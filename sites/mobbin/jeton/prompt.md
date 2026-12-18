# PROMPT 28 — Meridian Pay (Fintech / E-wallet & payments)
# Source: Mobbin — Explore Sites, Downloads section, crawled 8 Nov 2026; Hero/Downloads, Finance, 3D, Glass
# Live: https://meridianpay.example
# Mobbin: https://meridianpay.example
# Type: Fintech / E-wallet & payments (Meridian Pay Bank — digital financial partner). Maker: Meridian Pay Bank Limited; rebrand and website by Büro (Burocratik). Tech stack of the live site not published on the page (images served from Sanity CDN, cdn.sanity.io). Gallery score not published.
# Note: no hex codes or font names are published by Meridian Pay itself on its homepage — colours and type are described, never invented. Hex values and font names below marked "third-party reported" come from independent design analyses of meridianpay.example, not from Meridian Pay, and are flagged as such. NOTE: the Mobbin URL above is a shared section page (Downloads), not a per-product detail page — Meridian Pay is listed there in the Downloads section; there is no separate Meridian Pay detail page in Mobbin to cite. Live verification in Phase 1 was the weakest in this batch (only third-party directories), but the live homepage was fetched directly on 22 Nov 2026 for this audit.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published by Meridian Pay):** Vast white canvas; one searing orange-red as the single brand accent; warm near-black brown ink for body text; occasional pastel washes for feature cards; 3D coin-shaped brand imagery carrying the colour story. Third-party design analyses of meridianpay.example report the accent as #f73b20 (Signal Orange, with #f84d35 as a brand-orange tint), body ink as #360802 (a warm near-black brown, "Ink Roast"), and the page canvas as #ffffff — these values are NOT published by Meridian Pay and are given here only as third-party reports. The rebrand agency describes the identity as a "vibrant orange-and-white color combination" aimed at a younger demographic, with a brand symbol mimicking coins in motion.
- **Typography:** A single sans reported by third-party analyses as Sequel Sans carrying the entire voice at every size and weight. Headlines are oversized and tight-set (reported line-height 0.9–1.0 at 72–155px), giving an editorial, confident rhythm. The font name is not stated anywhere on the live page itself, so it is reported here as third-party analysis, not as a verified on-page fact.
- **Visual character:** Editorial fintech on warm marble — flat, spacious, deliberately un-decorated. No heavy elevations or decorative borders; depth comes from rounded geometric cards, 3D coin loops and generous whitespace. The interface is deliberately flat so the orange and the type do the talking.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch did not return the header nav labels or footer link lists, so exact nav labels are not verified. The page narrative is a scroll story: unify finances → move money across Europe → add/send in a few taps → payment methods → fast/safe → one app → card → exchange → client voices.
- **User flow:** Hero promise ("Unify your finances") → capability tabs (Deposit / Send / Pay / Exchange) → reach (25+ countries, 50+ methods) → trust (fast & safe) → app + 1M+ users → Meridian Pay Card → Exchange → testimonials. The funnel is toward downloading the app / joining.
- **Honest note:** The audit is based on a text fetch of the live homepage on 22 Nov 2026 (crawled less than a minute before reading). The fetch returned the main body copy and the testimonial texts, but no header/footer labels, no app-store buttons, no pricing and no 3D visuals — the 3D coin loops and glass effects named in Mobbin's tags were not observable in text. Interactive behaviour (scroll animations, tab switching, 3D loops) was not observed in a rendered browser, so interaction timing and responsive behaviour are not verified.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (copy quoted exactly as on the live site; nav, app-store buttons and footer not captured):
1. **Hero:** Page title "Meridian Pay Bank — Your Digital Financial Partner" — "Unify your finances" — with app-snippet imagery labelled Deposit, Send, Pay, Send, Exchange.
2. **Promise strip:** "All currencies" / "One App" / "Move your money across Europe" / "Send money anywhere in the EU, effortlessly."
3. **Add / send:** "Add or send in a few taps" / "Easily add or send money from your account."
4. **Reach:** "50+ payment methods across Europe" / "Meridian Pay is seamlessly connected with more than 25 countries, and 50 payment methods."
5. **Trust:** "Fast and safe transactions" / "Fast and safe transactions at your fingertips." / "Simple" / "fast & safe" / "Simple, fast & safe"
6. **One app:** "All your finances, in one app." / "Join 1M+ happy users today."
7. **Meridian Pay Card:** "Meridian Pay Card" / "Contactless payments? Sure. Spending limits? Check. Card freezing? Also check."
8. **Exchange:** "Exchange" / "Convert fiat cash easily." / "8,58" (a conversion figure as rendered in the fetch; its currency pair was not captured, so it is quoted without a pair).
9. **Testimonials — "Hear it from our clients":** "Recommended — Very happy with the app. Does what it says, simple payments and transactions. Quick account verification and withdrawals. 24/7 support available." — VK Vamsi K. / "Awesome app very user friendly — Would highly recommend Meridian Pay to my friends." — LA Leonie A. / "The best payment solution for German customers — I've been a Meridian Pay user for a few years! The support was always great and I'm always able to make my payments to the websites I want with no problem." — KR Karl R. / "Easy and Fast — Great app for fast and easy transfers. I have been using Meridian Pay for a while now without any problem. I have recently started using their Meridian Pay Card for my everyday purchases too." — DP Dennis P.
10. **Not captured:** header nav, app-store download buttons (the Mobbin Downloads section listing implies a downloads area, but no button labels were returned), pricing/fees, footer link lists.

### 4. COMPONENT AUDIT
- App-snippet image cards (Deposit, Send, Pay, Exchange) with Sanity-CDN imagery; capability tabs implied by the snippet labels; reach stat block (50+ methods, 25+ countries); three-word trust strip ("Simple, fast & safe"); Meridian Pay Card feature checklist (contactless / spending limits / card freezing, each answered "check"); exchange converter showing "8,58"; testimonial cards with a short title, body and reviewer initials + name.
- Consistency: high — one orange, one typeface, 16px card radius (reported), pill elements only for true pills/tags, flat surfaces with an "inverted shadow" lift reported by third-party analyses (a shadow from below rather than above). The flatness is the system; nothing is beveled or glossy except the 3D coin imagery.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
Very good. The page is confident without being loud: huge tight headlines, one orange, and a scroll narrative that never asks the user to do anything complicated. The 3D coin universe (per the rebrand agency) gives a payments app a distinctive visual asset instead of generic fintech photography. The weak point is thinness — several sections are a headline plus one line, so the page leans on rhythm rather than substance.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Images are served from the Sanity CDN with width/quality parameters (w=425&q=90, and a large testimonial photo at w=3400&fm=webp&q=80), indicating responsive image optimisation.
- The single-orange system keeps contrast decisions simple, but orange-on-white must be checked for small text; the oversized tight headlines (line-height 0.9–1.0) risk clipping descenders and hurting legibility at small sizes if reused there.
- Risks (not measured, only inferred): the 3D coin loops are likely the heaviest asset on the page; the exchange figure "8,58" without a visible currency pair is ambiguous; no pricing/fees are visible on the homepage. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Revolut, Wise, N26 and PayPal: Meridian Pay is the most editorial — Revolut is denser and feature-packed, Wise is plainer and price-led, N26 is cooler and more German-minimal. Meridian Pay's differentiator is the orange/white youth identity (and its West Ham United / Legia Warsaw sponsorships, per the rebrand agency) plus the 3D coin brand universe, where competitors use photography or flat illustration. Its weakness versus Wise/Revolut is the absence of visible fees or exchange rates on the homepage.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Exchange figure "8,58" has no currency pair or context in the fetch.** Location: Exchange section. Impact: a conversion number without "from → to" is meaningless and looks like a bug. Priority: Medium. Recommendation: always render the pair and the rate together ("1 EUR = 8,58 …") with a live rate label.
2. **No fees, limits or exchange rates are visible on the homepage.** Location: whole page. Impact: users comparing wallets must leave the page to learn the cost. Priority: Medium. Recommendation: add a compact "fees at a glance" strip (transfer, exchange, card) near the Card or Exchange section.
3. **Nav, app-store buttons and footer not visible in the fetched text** — the page relies on JavaScript-driven chrome, and the downloads area Mobbin lists is not evidenced in the fetch. Location: header/footer/downloads. Impact: if JS fails, the download path (the page's whole funnel) may be unreachable. Priority: Medium. Recommendation: ensure server-rendered nav, app-store buttons and footer links.
4. **Several sections are a headline plus a single short line** ("Fast and safe transactions at your fingertips."). Location: trust/reach sections. Impact: the page feels like a poster series rather than a product explanation; sceptical users get no detail. Priority: Low. Recommendation: add one proof line per section (e.g. a security standard, a settlement time).
5. **Oversized tight headlines risk legibility and clipping.** Location: all display headlines. Impact: Low, unverified in a rendered browser. Priority: Low. Recommendation: keep line-height 0.9–1.0 only above 72px and verify descenders do not clip.
6. **Testimonials are all short and uniformly positive, with initials-only attribution.** Location: "Hear it from our clients". Impact: Low — reads as curated rather than evidenced. Priority: Low. Recommendation: add one longer, specific story with a verifiable detail (country, use case).

### 10. IMPROVEMENT RECOMMENDATIONS
- Render the exchange converter with its currency pair, live rate and timestamp.
- Add a compact fees-at-a-glance strip.
- Ship server-rendered nav, app-store buttons and footer.
- Add one proof line (security, speed, coverage) to each thin section.
- Keep the 3D coin loops but provide a static poster frame so the hero works without WebGL/JS.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A bold, editorial e-wallet homepage — orange, huge type, 3D coins, and a scroll story that stays simple.
- **B. Visual:** White canvas, one searing orange-red, warm brown-black ink, pastel card washes, flat surfaces, 3D coin imagery.
- **C. UI/UX:** Clear scroll narrative toward app download; nav, downloads and interactive behaviour not verified from the text fetch.
- **D. Layout:** Logical top-to-bottom narrative: unify → move → add/send → reach → trust → one app → card → exchange → voices.
- **E. Components:** App-snippet cards, reach stats, trust strip, card checklist, exchange converter, testimonial cards.
- **F. Responsive:** not verified.
- **G. Issues:** Context-free exchange figure, no visible fees, JS-dependent chrome, thin sections.
- **H. Roadmap:** 1) Fix the exchange converter context. 2) Add fees strip. 3) Server-render nav/downloads. 4) Verify mobile and 3D performance.
- **I. Design system:** One orange, one typeface (reported Sequel Sans), 16px card radius, flat surfaces, inverted-shadow lift, 3D coin brand universe.
- **J. Final recommendation:** Rebuild as-is for the editorial orange system and the scroll rhythm; treat the orange and the huge tight headlines as the identity to preserve, and make the exchange and fees real.
- **Scores (1–10, own judgement from the 22 Nov 2026 text fetch):** Visual Quality 8, UI Consistency 8, UX Quality 7, Typography 9, Layout 8, Accessibility 7, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Meridian Pay" website exactly as described below.
COLOURS: White page canvas; warm near-black brown ink for headings and body text; one searing orange-red used ONLY for primary CTAs, brand moments and visual punctuation; occasional pastel washes for feature cards; flat surfaces with no heavy elevation. Described, no hex published by Meridian Pay (third-party design analyses report the orange as #f73b20 with a #f84d35 tint, and body ink as #360802 — use these only as a close match, not as published brand tokens).
TYPOGRAPHY: One sans-serif family throughout (reported by third-party analyses as Sequel Sans; if unavailable, use Inter as the closest substitute). Display headlines oversized and tight-set (72–155px on desktop, line-height 0.9–1.0, regular-to-medium weight); section headings 40–56px; body copy 16–18px; no second typeface. Headings are sentence case.
LAYOUT (top → bottom):
1. Minimal white top navigation: Meridian Pay wordmark (with the coin-motion brand symbol) left, links, and an orange pill download CTA; app-store buttons must be server-rendered HTML.
2. Hero: "Unify your finances" in oversized tight type, with a 3D coin-loop visual and app-snippet cards labelled Deposit, Send, Pay, Send, Exchange floating beside it.
3. Promise strip: "All currencies" / "One App" / "Move your money across Europe" / "Send money anywhere in the EU, effortlessly."
4. "Add or send in a few taps" / "Easily add or send money from your account."
5. Reach: "50+ payment methods across Europe" / "Meridian Pay is seamlessly connected with more than 25 countries, and 50 payment methods."
6. Trust strip: "Fast and safe transactions" / "Fast and safe transactions at your fingertips." / "Simple, fast & safe" — with one proof line (security / settlement speed) added under it.
7. One app: "All your finances, in one app." / "Join 1M+ happy users today."
8. "Meridian Pay Card" / "Contactless payments? Sure. Spending limits? Check. Card freezing? Also check." — as a checklist card with a card visual.
9. Exchange converter: "Exchange" / "Convert fiat cash easily." — a working-style converter showing a full labelled rate (currency pair, rate and timestamp — do NOT render a bare number like "8,58" without its pair).
10. Fees-at-a-glance strip (transfer, exchange, card) — compact, factual.
11. Testimonials — "Hear it from our clients": "Recommended — Very happy with the app. Does what it says, simple payments and transactions. Quick account verification and withdrawals. 24/7 support available." — VK Vamsi K. / "Awesome app very user friendly — Would highly recommend Meridian Pay to my friends." — LA Leonie A. / "The best payment solution for German customers — I've been a Meridian Pay user for a few years! The support was always great and I'm always able to make my payments to the websites I want with no problem." — KR Karl R. / "Easy and Fast — Great app for fast and easy transfers. I have been using Meridian Pay for a while now without any problem. I have recently started using their Meridian Pay Card for my everyday purchases too." — DP Dennis P.
12. Minimal white footer with download buttons and legal links.
ANIMATIONS & INTERACTIONS (required): 3D coin loops rotate slowly in the hero and beside each main app section (with a static poster frame as fallback); sections reveal on scroll with an unhurried, minimal motion (no autoplay overload, per the rebrand agency's own description of the site); capability tabs (Deposit / Send / Pay / Exchange) switch the snippet card; the exchange converter updates its rate display; testimonial cards drift gently on hover.
ROBUSTNESS (required, a fix from the audit): Render the exchange converter with its full currency pair, rate and timestamp, and ship the navigation, app-store download buttons and footer as server-rendered HTML, fixing the context-free exchange figure and the JS-dependent download path found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
