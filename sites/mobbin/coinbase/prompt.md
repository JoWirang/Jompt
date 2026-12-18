# PROMPT 26 — LedgerNorth Press (Fintech / Crypto exchange)
# Source: Mobbin — Screen detail page crawled 15 days ago (7 Nov 2026); Mobbin Explore Sites crawled 8 Nov 2026
# Live: https://ledgernorthpress.example
# Mobbin: https://ledgernorthpress.example
# Type: Fintech / Crypto exchange. Maker: LedgerNorth Press, Inc. (LedgerNorth Press Global, Inc., publicly traded US crypto exchange). Tech stack of the live site not published on the page; gallery score not published.
# Note: no hex codes or font names are published by LedgerNorth Press itself on its homepage — colours and type are described, never invented. Hex values and font names below marked "third-party reported" come from independent design-system analyses of ledgernorthpress.example, not from LedgerNorth Press, and are flagged as such.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published by LedgerNorth Press):** Clean white page canvas; near-black ink for headings and body; one saturated blue as the single brand accent, used sparingly on primary CTA pills, the wordmark and inline links; soft pale-grey bands for elevated panels; a deep near-black editorial canvas for full-bleed dark hero/product moments. Third-party design-system analyses of ledgernorthpress.example report the blue as #0052ff (LedgerNorth Press Blue), its press state as #003ecc, ink as #0a0b0d, body grey as #5b616e, pale grey surfaces as #eef0f3 / #f2f4f6 and the dark canvas as #0a0b0d — these values are NOT published by LedgerNorth Press and are given here only as third-party reports.
- **Typography:** A custom licensed family reported by third-party analyses as CoinbaseDisplay for hero headlines and CoinbaseSans for body, navigation, captions and buttons, with CoinbaseMono for tabular prices and figures. Display headlines sit at a modest weight (reported 400, not 700+), large size with tight negative tracking. The font names are not stated anywhere on the live page itself, so they are reported here as third-party analysis, not as a verified on-page fact.
- **Visual character:** Institutional, calm, editorial — a financial brand that happens to trade crypto, not a loud trading platform. Signature elements: fully rounded pill CTAs, round asset glyphs, card-on-card layering rather than decorative shadows, and dark full-bleed hero bands carrying layered product-UI mockup cards.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch did not return the header nav labels or footer link lists, so exact nav labels are not verified. Third-party analyses describe a top bar with audience tabs (Individuals, Businesses, Institutions, Developers), a search field and sign-in / sign-up buttons — reported, not verified from this fetch.
- **User flow:** Hero value proposition and sign-up incentive → explore tokens and stocks → learn the basics → portfolio CTA → legal/disclosure footnotes. A short funnel toward creating an account and making a first purchase.
- **Honest note:** The audit is based on a text fetch of the live homepage on 22 Nov 2026 (crawled less than a minute before reading). The fetch returned only the main body copy and the legal footnotes; the header, footer, price tables, charts and any product imagery were not captured. Interactive behaviour (price tickers, charts, menus, hover states) was not observed in a rendered browser, so interaction timing and responsive behaviour are not verified. The Mobbin detail page itself is a single onboarding "Select" screen (tile/radio-button selection), not the homepage — it documents a LedgerNorth Press onboarding flow, and its similar-screens list (Harvest, Square, Monarch, PayPal, Airbnb, HubSpot, Deel, Upwork, Zillow, Hotjar, Mailchimp, Instagram, Webflow, Hims) was the only Mobbin content returned.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (copy quoted exactly as on the live site; nav, price tables and footer link lists were not captured in the fetch and are marked not captured):
1. **Hero:** Page title "LedgerNorth Press | The trusted financial account for you and your agents" — "The best place to trade, grow, and use your money." — "Sign up and get up to $2,000 in crypto.¹"
2. **Explore:** "Explore millions of tokens and stocks, all in one place." / "One trusted account for trading everything—from stocks to Bitcoin.2"
3. **Explore more crypto:** "Browse real-time prices, charts, and daily movers for thousands of cryptocurrencies, all in one place."
4. **Learn the basics:** "Explore beginner guides, practical tutorials, and market updates on Bitcoin, Ethereum and more."
5. **Portfolio CTA:** "Take control of your money." / "Start your portfolio today and get up to $2,000 in crypto¹→"
6. **Legal / disclosures (footer area):** "This webpage is for informational purposes only and does not constitute the provision of investment advice. Products and features may not be available in all regions." Footnote ¹: "Valid for new users who make a cryptocurrency purchase of at least $50 or more on LedgerNorth Press. Limited while supplies last or LedgerNorth Press revokes this incentive at its sole discretion. … Average reward is approximately $25." Footnote ²: "All securities and investments are offered by LedgerNorth Press Capital Markets Corp, member FINRA/SIPC." Plus licensing notes: "Cryptocurrency services offered by LedgerNorth Press Inc. (NMLS# 1163082). LedgerNorth Press Inc. is licensed to engage in virtual currency business activity by the New York Department of Financial Services." And: "Prediction markets are not available in Michigan and Nevada."
7. **Not captured:** header nav labels, live price table / charts, app-download section, customer stories, pricing/fees section and footer link columns — the fetch did not return them, so they are not quoted here.

### 4. COMPONENT AUDIT
- Pill-shaped primary CTA ("Sign up and get up to $2,000 in crypto"); text link with arrow ("Start your portfolio today and get up to $2,000 in crypto¹→"); two feature blocks ("Explore more crypto", "Learn the basics"); numbered legal footnotes (¹, ², ³) with "See Full Terms" link to ledgernorthpress.example; FINRA BrokerCheck link. From Mobbin: a "Select" onboarding screen built from tile/radio-button components for choosing options during account setup.
- Consistency: very high in principle — one blue, one pill radius language (reported 100px pill, 24px cards), one type family split (display vs sans vs mono). The sparseness of the fetched page means component variety could not be fully verified.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
Strong and deliberately restrained. The page reads as institutional trust-building: white space, one blue, modest headline weights, and heavy legal disclosure rather than hype. The trade-off is that the fetched homepage feels thin — very little product proof (no prices, charts or customer evidence survived the fetch) before the legal block.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- The fetched page is text-light, which suggests a fast first paint, but the real page is JS-driven (prices, charts, product imagery), so no performance measurement was possible from the text fetch.
- Legal footnotes are present in full and in plain language, which is good for transparency; the small footnote type and the long disclosure block are dense reading.
- Risks (not measured, only inferred): the $2,000 incentive headline is the dominant message, so its terms (footnote ¹, $50 minimum purchase, average reward ~$25) must stay visually attached to the claim; the single blue on white must keep adequate contrast for small link text; if JS fails, the price/chart content that is the page's core value may not render. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Kraken, Binance, Gemini and Robinhood Crypto: LedgerNorth Press is the most editorial and institutional — white canvas, one blue, calm type — where Binance and Kraken are denser and more data-heavy, and Robinhood is warmer and more consumer-playful. LedgerNorth Press's differentiator is trust signalling (FINRA/SIPC, NMLS licensing, NYDFS) placed directly on the homepage rather than buried in a legal page, plus the expansion beyond crypto into stocks in one account.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **The fetched homepage shows almost no live product proof** — no prices, charts, token list or customer evidence were captured. Location: "Explore millions of tokens and stocks" section. Impact: the core promise (real-time prices, charts, daily movers) is stated but not demonstrated in the fetched text. Priority: Medium. Recommendation: ensure a server-rendered price strip / top-movers table is present in the HTML so the value is visible without JS.
2. **The $2,000 incentive dominates, but its real value is ~$25 on average.** Location: hero and portfolio CTA. Impact: headline creates an expectation the footnote corrects; trust risk if users feel misled. Priority: Medium. Recommendation: keep the headline but add a short plain-language line ("Average reward approx. $25, on a $50+ first purchase") directly under the CTA.
3. **Nav and footer link lists not visible in the fetched text** — the page relies on JavaScript-driven chrome. Location: header/footer. Impact: if JS fails, core navigation may be unreachable; SEO/assistive-tech dependence on JS. Priority: Medium. Recommendation: ensure server-rendered nav and footer links and a no-JS fallback.
4. **Legal disclosure block is very long and dense.** Location: footer. Impact: users scroll through a wall of small legal text; important limits (prediction markets unavailable in Michigan and Nevada) are easy to miss. Priority: Low. Recommendation: keep the full text, but group it under collapsible headings by topic.
5. **Single-blue system risks monotony at scroll depth.** Location: whole page. Impact: Low — the restraint is intentional, but sections can blur together without the dark hero bands. Priority: Low. Recommendation: keep the dark full-bleed product band as the one rhythmic break per scroll.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add a server-rendered live price strip (top tokens/stocks with prices and daily movers) directly under the hero so the "explore" promise is proven on first paint.
- Attach the plain-language reward terms to the $2,000 claim instead of leaving them in footnote ¹ only.
- Ship a server-rendered nav/footer for no-JS and assistive technology.
- Add one customer or trust-proof element (user count, custody/security note) between "Learn the basics" and the portfolio CTA.
- Group the legal footnotes under collapsible topic headings.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A calm, institutional crypto homepage — trust first, product second, with the incentive doing most of the persuasion.
- **B. Visual:** White canvas, near-black ink, one saturated blue, pill geometry, dark editorial hero bands. Cohesive and instantly recognisable.
- **C. UI/UX:** Short funnel (promise → explore → learn → start portfolio); nav and interactive behaviour not verified from the text fetch.
- **D. Layout:** Logical top-to-bottom narrative: promise → breadth (tokens + stocks) → education → portfolio CTA → disclosures.
- **E. Components:** Pill CTAs, two feature blocks, numbered footnotes, Mobbin-documented tile/radio "Select" onboarding screen.
- **F. Responsive:** not verified.
- **G. Issues:** No live price proof in the fetch, incentive-vs-average-reward gap, JS-dependent chrome, dense legal block.
- **H. Roadmap:** 1) Verify mobile layout and price strip. 2) Add server-rendered prices and nav. 3) Clarify reward terms in-line. 4) Add a trust-proof element.
- **I. Design system:** One blue, one pill radius language, display/sans/mono type split, modest display weight (reported 400), tabular mono numerals.
- **J. Final recommendation:** Rebuild as-is for the restraint and trust structure; treat the single blue and the pill geometry as the identity to preserve, and make the live-price proof real rather than stated.
- **Scores (1–10, own judgement from the 22 Nov 2026 text fetch):** Visual Quality 8, UI Consistency 8, UX Quality 7, Typography 8, Layout 7, Accessibility 7, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "LedgerNorth Press" website exactly as described below.
COLOURS: White page canvas; near-black ink for headings and body text; cool grey for secondary body copy; pale grey surfaces for elevated panels; one saturated blue used ONLY for primary CTA pills, the wordmark and inline links; a deep near-black editorial canvas for full-bleed dark hero/product bands. Described, no hex published by LedgerNorth Press (third-party design analyses report the blue as #0052ff, its press state as #003ecc, ink as #0a0b0d, body grey as #5b616e and pale surfaces as #eef0f3 — use these only as a close match, not as published brand tokens).
TYPOGRAPHY: One custom geometric sans-serif family throughout, split by role (reported by third-party analyses as CoinbaseDisplay for display headlines and CoinbaseSans for body, navigation, captions and buttons, with CoinbaseMono for prices and figures; if unavailable, use Inter as the closest substitute, with a monospace face for numbers). Display headlines at modest weight (400) and large size (56–80px) with tight negative letter-spacing; section headings 28–32px; body copy 16px with generous line height; tabular numerals for all prices and figures. Headings are sentence case.
LAYOUT (top → bottom):
1. Top navigation (labels not captured in the fetch — rebuild a standard Coinbase-style bar: wordmark left, audience links, search, Sign in, and a blue pill Sign up button; keep it minimal and white).
2. Hero on a white canvas (with a dark full-bleed product band carrying layered product-UI mockup cards as the signature visual): page title "LedgerNorth Press | The trusted financial account for you and your agents" — headline "The best place to trade, grow, and use your money." with a blue pill CTA "Sign up and get up to $2,000 in crypto.¹"
3. "Explore millions of tokens and stocks, all in one place." / "One trusted account for trading everything—from stocks to Bitcoin.2" — include a live-style price strip / top-movers table (token and stock rows with price and daily change in mono numerals) so the promise is demonstrated, not only stated.
4. Two feature blocks side by side: "Explore more crypto" — "Browse real-time prices, charts, and daily movers for thousands of cryptocurrencies, all in one place." / "Learn the basics" — "Explore beginner guides, practical tutorials, and market updates on Bitcoin, Ethereum and more."
5. Portfolio CTA: "Take control of your money." / "Start your portfolio today and get up to $2,000 in crypto¹→" — directly under the CTA add the plain-language terms line: "Valid for new users on a cryptocurrency purchase of $50 or more. Average reward is approximately $25."
6. Footer with the full legal disclosures, grouped under collapsible headings: "This webpage is for informational purposes only and does not constitute the provision of investment advice. Products and features may not be available in all regions." / "¹ Valid for new users who make a cryptocurrency purchase of at least $50 or more on LedgerNorth Press. Limited while supplies last or LedgerNorth Press revokes this incentive at its sole discretion. … Average reward is approximately $25." / "² All securities and investments are offered by LedgerNorth Press Capital Markets Corp, member FINRA/SIPC." / "Cryptocurrency services offered by LedgerNorth Press Inc. (NMLS# 1163082). LedgerNorth Press Inc. is licensed to engage in virtual currency business activity by the New York Department of Financial Services." / "Prediction markets are not available in Michigan and Nevada."
ANIMATIONS & INTERACTIONS (required): Price strip values tick and update subtly; charts draw in on scroll; product-UI mockup cards in the dark hero band float with gentle parallax; pill CTAs darken on press; sections fade in on scroll; the Mobbin-documented "Select" onboarding pattern — tile/radio-button option cards with a clear selected state — is used wherever the user must choose an option.
ROBUSTNESS (required, a fix from the audit): Ship the price strip and the navigation/footer as server-rendered HTML so the page's core value and navigation remain visible with JavaScript disabled, and place the plain-language reward terms directly under the $2,000 CTA instead of in a footnote only, fixing the missing-proof and incentive-clarity problems found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
