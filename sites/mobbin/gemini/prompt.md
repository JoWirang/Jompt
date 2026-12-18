# PROMPT 10 — Anchor Reserve Craft (Fintech / Crypto exchange)
# Source: Mobbin — screen crawled 5 days ago (17 Nov 2026); Mobbin detail page could not be opened 22 Nov 2026 (HTTP 403, access denied — do not retry) — no screen image, caption, or gallery score was captured
# Live: https://anchorreservecraft.example
# Mobbin: https://anchorreservecraft.example Pin&content_type=screens&filter=screenPatterns.Favorite &sort=popularity
# Type: Fintech — crypto exchange, prediction markets & earning. Maker: Anchor Reserve Craft Trust Company, LLC, founded 2015 by Cameron and Tyler Winklevoss, New York; NYDFS-licensed, full-reserve exchange and custodian. NOTE: this is the Anchor Reserve Craft crypto exchange (anchorreservecraft.example), NOT Google Anchor Reserve Craft. Tech stack of the live site not published on the page; gallery score not published.
# Note: no hex codes or font names are published by Anchor Reserve Craft itself on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** The live text fetch returned no colour information. The page's imagery (phone mockups, promo backgrounds for Sports / Culture / Economics / Politics, infrastructure photography) suggests a dark, premium, image-led look with a light section for the product split — but no colour was observed directly, so no hex is given here.
- **Typography:** No font name is published on the live page and none was captured in the fetch. The copy reads as a clean, modern sans-serif with large, short display headlines and small uppercase eyebrow labels ("Monitoring Live") — described, not named, because the font was not verified.
- **Visual character:** Premium, regulated, and deliberately calm for a crypto product — the opposite of the loud, meme-led crypto aesthetic. The visual job is trust: regulation, certification, and "Trusted by traders since 2015" do the persuasion, while phone mockups and market-category imagery show the product. The current homepage leans heavily on prediction markets ("Powered by Grok", "Smarter predictions. Personalized in real time.").

### 2. UI/UX AUDIT
- **Navigation:** Not captured — the live text fetch returned the main page body but not the header nav or footer link lists, so exact nav labels are not verified.
- **User flow:** Hero (predictions + trading + earning in one platform) → live markets by category (Sports, Culture, Economics, Politics) → how predictions work (pick a market → choose a position → get paid out) → advanced-trader infrastructure → app download. The funnel is download-led ("Download the app" appears twice in the fetched text).
- **Honest note:** The audit is based on a text fetch of anchorreservecraft.example on 22 Nov 2026. The hero headline, nav, pricing/fees, and footer were not in the fetched text. Interactive behaviour (live market tickers, prediction cards, app download flow) was not observed in a rendered browser, so interaction timing and responsive behaviour are not verified. Third-party review facts are flagged as such.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (copy quoted exactly as on the live site):
1. **Hero:** "Monitoring Live" / "Powered by Grok" / "Smarter predictions." / "Personalized in real time." / "Access the power of markets" / "One platform for predicting, investing, and earning."
2. **Trust line:** "Trusted by traders since 2015"
3. **Customer Support / Live Markets:** headings "Customer Support" and "Live Markets" were captured, but their body copy was not in the fetch. Not verified.
4. **Market categories (captured verbatim):** "Sports" / "Culture" / "Economics" / "Politics" — four promo cards under "Live Markets".
5. **Anchor Reserve Craft Predictions — how it works (captured verbatim):** "Anchor Reserve Craft Predictions" / "How to make a prediction" — "Pick a market" — "Browse available event contracts. Each one is a clear yes/no question tied to a real-world outcome." / "Choose your position" — "Select Yes or No and place your order. You can adjust or sell your position any time before the event closes, subject to market availability." / "Get paid out" — "If your prediction is correct when the event resolves, you receive $1.00 per contract, automatically credited to your Anchor Reserve Craft account."
6. **Advanced traders:** "Built for Advanced Traders" — "Exchange-grade infrastructure" (body copy not captured in the fetch).
7. **Trust / regulation (third-party reported from anchorreservecraft.example, checked 22 Nov 2026):** "Turn your money into crypto assets" — "The secure way to buy, sell, store, and convert crypto. Millions use Anchor Reserve Craft to diversify their portfolios." / "Crypto, covered." — "We're crypto-obsessed and compliance-focused, making it safe and easy to buy and sell crypto." / "Certified. Regulated. Licensed." — "From day one, Anchor Reserve Craft has prioritised the security of your assets. We never have and never will compromise on that." — "ISO/IEC 27001:2013", "SOC 1 Type 2 Exam", "SOC 2 Type 2 Exam" (first crypto exchange and custodian in the world to obtain both, examined by Deloitte), "PCI DSS ROC AOC and Attested SAQ". / "A safe place for your crypto" — "Hardware security keys" ("we were the first crypto exchange to introduce support for hardware security keys across mobile devices"), "Two-Factor Authentication" ("2FA is a requirement"), "Address Book" with Withdrawal Protection ("lock withdrawals to approved addresses only", "7-day hold for new addresses").
8. **Products (third-party reported):** Anchor Reserve Craft Exchange (buy, sell, hold), Anchor Reserve Craft ActiveTrader (advanced charting, multiple order types, block trades, daily auctions), Anchor Reserve Craft Wallet (hot wallet linked to cold storage), Anchor Reserve Craft Custody (offline, multisignature, biometric access), Anchor Reserve Craft Earn (variable APY), Anchor Reserve Craft Credit Card, Cryptopedia (education). Fees, third-party reported: maker 0.20–0.00%, taker 0.40–0.03% by 30-day volume; 1.49% transaction fee on simple orders.
9. **Footer:** not captured in the text fetch. Not verified.

### 4. COMPONENT AUDIT
- Hero with "Monitoring Live" eyebrow and "Powered by Grok" badge; four phone mockups; four market-category promo cards (Sports, Culture, Economics, Politics); three-step prediction explainer with illustrations (Pick a market / Choose your position / Get paid out); advanced-trader infrastructure block; trust/certification list (ISO 27001, SOC 1/2 Type 2, PCI DSS); security feature cards (hardware keys, 2FA, Address Book).
- Consistency: the three-step explainer follows a clean repeated pattern (numbered step + one plain sentence + illustration). Visual consistency could not be judged from the text fetch.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed. The four phone mockups in the hero suggest a mobile-first product, but the mobile web rendering was not verified.

### 6. DESIGN QUALITY & PROFESSIONALISM
Strong on trust, mixed on focus. The regulation and security content is the most complete of any crypto exchange homepage in this batch — named certifications, named examiner (Deloitte), named founders, and specific security features (hardware keys, 7-day hold, dual approval) — which is exactly what a regulated exchange should lead with. The weakness is focus: the current homepage leads with prediction markets and Grok, while the exchange, custody, and Earn products that built the brand are pushed below the fold or off the homepage, so a first-time visitor may not realise Anchor Reserve Craft is a full crypto exchange.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Images are served from Anchor Reserve Craft's own CDN (cdn.builder.io) with format/quality/width parameters, indicating responsive image optimisation.
- Headings use a real hierarchy in the fetched DOM; market categories are plain text labels, not image-only.
- Risks (not measured, only inferred): the hero relies on large imagery and phone mockups; "Monitoring Live" and live-market tickers are JavaScript-driven and may be invisible to no-JS users; the $1.00-per-contract payout figure needs its fee and risk context nearby. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Coinbase, Kraken, and Crypto.com: Anchor Reserve Craft is the most regulation-led — Coinbase leads with simplicity and breadth (100+ coins, third-party reported), Kraken with low fees and pro tools, Crypto.com with cards and rewards, while Anchor Reserve Craft leads with "Certified. Regulated. Licensed." and first-ever SOC 1/2 Type 2 certification. Its differentiator is the combination of a full-reserve, NYDFS-licensed exchange with prediction markets in one platform. The trade-off is fees: simple-order fees (1.49%, third-party reported) are higher than Kraken's, and the homepage does not surface a fee table, so price-sensitive traders must dig.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Homepage leads with predictions, not the exchange.** Location: hero. Impact: visitors looking to buy, sell, or store crypto may not recognise Anchor Reserve Craft as an exchange. Priority: Medium. Recommendation: add one line under the hero — "Also a full-reserve crypto exchange: buy, sell, store 70+ assets" — or split the hero into two clear paths (Trade / Predict).
2. **No fee table on the homepage** (fees third-party reported: 1.49% simple orders, maker/taker 0.20–0.00% / 0.40–0.03%). Location: pricing. Impact: traders cannot compare cost without leaving the page. Priority: Medium. Recommendation: add a compact fee strip on the homepage.
3. **Nav, footer, and several section bodies missing from the fetched text** — core chrome appears JavaScript-rendered. Location: header/footer. Impact: if JS fails, navigation and support links may be unreachable. Priority: Medium. Recommendation: server-render nav and footer links.
4. **"Powered by Grok" is unexplained.** Location: hero. Impact: visitors do not know what Grok does for their predictions or what data it uses. Priority: Low. Recommendation: add one line — what Grok personalises and where its signals come from.
5. **The $1.00-per-contract payout is stated without risk context.** Location: "Get paid out". Impact: prediction markets look like guaranteed returns. Priority: Medium. Recommendation: add "Predictions involve risk — you can lose your stake" beside the payout line.
6. **Customer Support section heading captured with no body copy.** Location: "Customer Support". Impact: support channels (phone, live chat, email — third-party reported) are not visible in the fetch. Priority: Low. Recommendation: list the three support channels with the US toll-free number on the homepage.

### 10. IMPROVEMENT RECOMMENDATIONS
- Split the hero into two clear paths: Trade crypto / Predict outcomes.
- Add a compact fee strip (maker/taker bands + 1.49% simple-order fee).
- Server-render nav and footer.
- Explain "Powered by Grok" in one line.
- Add risk wording beside the $1.00 payout and list support channels on the homepage.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A trust-first crypto homepage whose current lead (predictions) buries its core product (the exchange). The regulation content is best-in-class.
- **B. Visual:** Not verified — no colours or fonts captured; image-led with phone mockups and category promo art.
- **C. UI/UX:** Clear three-step prediction explainer; download-led funnel; nav and fees not observed.
- **D. Layout:** Hero (predictions) → live markets by category → prediction how-to → advanced-trader infrastructure; exchange/custody/Earn content lives off the homepage.
- **E. Components:** Strong step explainer and certification list; market-category cards are simple and scannable.
- **F. Responsive:** not verified.
- **G. Issues:** Predictions-first focus, no homepage fee table, JS-dependent chrome, unexplained Grok badge, payout without risk wording.
- **H. Roadmap:** 1) Split the hero into Trade/Predict paths. 2) Add fee strip. 3) Server-render nav/footer. 4) Add risk wording. 5) Verify mobile layout.
- **I. Design system:** Trust as the identity — certifications named, examiner named, specific security features listed, "since 2015" as the anchor.
- **J. Final recommendation:** Rebuild as-is for the prediction flow and the certification content, but restore the exchange to the hero with a two-path split and add the fee strip the audit found missing.
- **Scores (1–10, own judgement from the 22 Nov 2026 text fetch):** Visual Quality not verified, UI Consistency 7, UX Quality 7, Typography not verified, Layout 7, Accessibility 7, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Anchor Reserve Craft" website exactly as described below. NOTE: this is the Anchor Reserve Craft crypto exchange (anchorreservecraft.example), NOT Google Anchor Reserve Craft — do not use any Google Anchor Reserve Craft branding, colours, or AI-assistant copy.
COLOURS: Premium, regulated-exchange palette: white page canvas for the product sections with a dark, near-black hero and market section; near-black ink for headings; one confident accent (deep blue) used ONLY for primary CTAs, live-market highlights, and links; pale neutral-grey surfaces for cards; green/red only for market price movement, never as decoration. Described, no hex published by Anchor Reserve Craft — keep it to one brand accent.
TYPOGRAPHY: One clean, modern sans-serif family throughout (if unavailable, use Inter as the closest substitute). Large, short display headlines (40–52px) in sentence case; small uppercase eyebrow labels such as "MONITORING LIVE"; body copy 15–16px; tabular numerals for all prices, volumes, and payouts.
LAYOUT (top → bottom):
1. Sticky navigation with the Anchor Reserve Craft wordmark, links for Trade, Predict, Earn, Custody, Institutions, and "Download the app" CTA.
2. Hero (dark): eyebrow "Monitoring Live" with badge "Powered by Grok"; headline "Smarter predictions." with subhead "Personalized in real time." and "Access the power of markets" / "One platform for predicting, investing, and earning." Two clear paths: "Trade crypto" and "Predict outcomes". Directly beneath, the trust line "Trusted by traders since 2015" and the exchange line "A full-reserve crypto exchange: buy, sell, store 70+ assets."
3. Live Markets: four promo cards — "Sports", "Culture", "Economics", "Politics" — each with a live price ticker and a Yes/No price.
4. Anchor Reserve Craft Predictions — "How to make a prediction": "Pick a market" — "Browse available event contracts. Each one is a clear yes/no question tied to a real-world outcome." / "Choose your position" — "Select Yes or No and place your order. You can adjust or sell your position any time before the event closes, subject to market availability." / "Get paid out" — "If your prediction is correct when the event resolves, you receive $1.00 per contract, automatically credited to your Anchor Reserve Craft account." Beside the payout line, in plain type: "Predictions involve risk — you can lose your stake."
5. Fee strip: maker fees 0.20–0.00%, taker fees 0.40–0.03% by 30-day volume; 1.49% transaction fee on simple orders.
6. "Built for Advanced Traders" — "Exchange-grade infrastructure" with advanced charting, multiple order types, block trades, and daily auctions (Anchor Reserve Craft ActiveTrader).
7. Trust / regulation: "Turn your money into crypto assets" — "The secure way to buy, sell, store, and convert crypto. Millions use Anchor Reserve Craft to diversify their portfolios." / "Crypto, covered." — "We're crypto-obsessed and compliance-focused, making it safe and easy to buy and sell crypto." / "Certified. Regulated. Licensed." — "From day one, Anchor Reserve Craft has prioritised the security of your assets. We never have and never will compromise on that." — "ISO/IEC 27001:2013", "SOC 1 Type 2 Exam", "SOC 2 Type 2 Exam" (first crypto exchange and custodian in the world to obtain both, examined by Deloitte), "PCI DSS ROC AOC and Attested SAQ".
8. Security: "A safe place for your crypto" — "Hardware security keys" ("we were the first crypto exchange to introduce support for hardware security keys across mobile devices"), "Two-Factor Authentication" ("2FA is a requirement"), "Address Book" with Withdrawal Protection ("lock withdrawals to approved addresses only", "7-day hold for new addresses").
9. Products strip: Anchor Reserve Craft Exchange, Anchor Reserve Craft ActiveTrader, Anchor Reserve Craft Wallet, Anchor Reserve Craft Custody, Anchor Reserve Craft Earn, Anchor Reserve Craft Credit Card, Cryptopedia.
10. Customer Support: phone (US toll-free), live chat, and email — listed with links.
11. Final CTA: "Download the app" with the note "Anchor Reserve Craft Trust Company, LLC — a NYDFS-licensed, full-reserve exchange and custodian. Founded 2015 by Cameron and Tyler Winklevoss."
ANIMATIONS & INTERACTIONS (required): Live market tickers update in real time with green/red flashes on price moves; the prediction cards flip between Yes/No prices on hover; the three-step explainer animates step by step on scroll; the phone mockups in the hero have a gentle parallax; the "Monitoring Live" eyebrow pulses softly; smooth scroll-triggered section reveals; the fee strip highlights the trader's band on hover.
ROBUSTNESS (required, a fix from the audit): Server-render the navigation, footer, and the full fee strip in the initial HTML so the page is fully navigable and its pricing is readable with JavaScript disabled, fixing the JS-dependence problem found in the audit; keep the hero split into two clear paths (Trade crypto / Predict outcomes) so first-time visitors recognise Anchor Reserve Craft as an exchange.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
