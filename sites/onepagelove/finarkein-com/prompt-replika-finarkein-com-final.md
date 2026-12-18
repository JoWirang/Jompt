# Meridian Pay House — BFSI Data-Intelligence Company Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds enterprise fintech marketing sites 1:1: cream canvas, deep green and lime brand colours, bold clean sans headings and a few precise scroll reveals.

## Goal
Rebuild the Meridian Pay House homepage (https://meridianpayhouse.example), a financial-technology company building autonomous learning systems for banking, financial services and insurance (BFSI), as one self-contained `index.html`, plus the "Data Collection" product page as a second view in the same file (`#data-collection`).

## Rules
1. Copy text verbatim, including "[ Stack ]" with its brackets and spaces, "feature." in "Better experience with faster journeys and feature.", and "ACLV".
2. Keep numbers exactly: "01"–"04", "© 2026 Meridian Pay House Analytics Pvt. Ltd.", "CIN: U74000HD2019PTC100001", "ISO 27001 CERTIFIED", "AICPA SOC 2 INDEPENDENTLY AUDITED".
3. Measured tokens: `--green: #132318`, `--lime: #E1FF76`, `--cream: #f8f6ef`, `--panel: #f2eee5`, `--line: #E4E1DA`, `--container: 1216px`, `--ease: cubic-bezier(.65,0,.35,1)`. Cream page, dark green footer and "How it works" band, lime solutions band.
4. Font names are not used: a clean, slightly condensed modern sans for headings (hero H1 80px, 40px on mobile), a clean sans for body, a monospace for small capitals labels.
5. The email field stays empty and never submits. The "Products" menu opens on click (not hover). Stack-card videos did not play: build static cards. No cookie banner.
6. Client logos are shown as plain wordmarks (no image files). All imagery is CSS / inline SVG.
7. Respect `prefers-reduced-motion`: no marquee, no wipe, no auto-advance; all text visible.

---

# Replica Specification

## §1 Identity
Meridian Pay House — "Autonomous Learning Systems for BFSI." English. Tab title of the second page: "Consented Data Collection via Account Aggregator | Meridian Pay House".

## §2 Header
Logo "Meridian Pay House" left. Nav: "Products ∨" (click opens a panel: "Data Collection" — "Capture financial signals with consent."; "Data Intelligence" — "Turn data into insights that matter."; "Decision Intelligence" — "Reliable decisions you can count on."), "Solutions ∨", "Company", "Resources", "▶ BUILD WITH US" (turns lime on hover). Nav links transition background and colour in 250ms; chevrons rotate in 250ms.

## §3 Hero (two columns)
Left: H1 "Systems of Intelligence." revealed by a lime block wipe (on the source it showed blank on first load and appeared after scrolling away and back). Right column: "Autonomous Learning Systems for BFSI.", button "BUILD WITH US", empty email field "What's your work email?". Under the hero a lime-green dotted X pattern.

## §4 Client logo strip (marquee)
Wordmarks looping left: "Northgate card", "BKR", "K&M", "Saathi Small Finance Bank", "vela", "KESTREL GENERAL", "LKHFL", "RAJAN HOUSING FINANCE", "ORBIT", "ORBIT MAX LIFE INSURANCE", "UVI Mutual Fund", "Northgate Life", "fyno", "RAJAN FINSERV", "Bandhu Bank". 30s per loop, linear, infinite; pauses on hover.

## §5 Case studies
"POWERED BY Meridian Pay House" / "Intelligence at work." with "<" and ">" arrows (scroll the row). Cards: "LENDING" — "Northgate Cards expanded business to NTB and NTC customers." — "Northgate card"; "NEW BUSINESS" — "Summit Fincorp onboards Meridian Pay House's SLM powered decision intelligence suite".

## §6 How it works (dark green band)
"HOW IT WORKS" / "The [ Stack ] That Makes It Possible." (lime block wipe on scroll). A dotted chess-knight / shield motif in the centre. Four pale stack cards: "01 DATA COLLECTION" — "Capture every signal with consent."; "02 DATA INTELLIGENCE" — "Turn data into insights that matter."; "03 DECISION INTELLIGENCE" — "Decisions you can trust."; "04 AUTONOMOUS ACTIONS" — "Auto-execute with confidence."

## §7 Solutions (lime band, vertical auto slider)
"SOLUTIONS THAT DRIVE IMPACT". Slide 1: "Better visibility. Sharper insights. Smarter advice." / "WEALTH ACCESSIBILITY AT SCALE" with a flow diagram "Wealth Accessibility", "USER", "INSTITUTIONS", "LENDER", "RAW DATA", "ACTION", "Raw data is collected and processed", "LEARN MORE →". Slide 2: "Smarter underwriting. Faster decisions. Lower risk." / "END-TO-END INSURANCE INTELLIGENCE". Auto-advance every 4s, 650ms slide, heading fade 0.28s with ±16px; paused while hovered.

## §8 Your way in
"YOUR WAY IN" / "Built to work with you." Four columns:
- "Risk" — "Develop policies to foster growth and minimize risk." — "Manage risks and create mitigation plans early."
- "Operations" — "Tailored solutions reduce inefficiencies." — "Cut costs, boost margins, and enhance flexibility."
- "Sales" — "Exceed targets with lead intelligence." — "Boost retention and ACLV with timely actions."
- "Product" — "Better experience with faster journeys and feature." — "Expanding capabilities that drive business growth."

## §9 Footer (dark green)
"Meridian Pay House", "GET IN TOUCH", "LINKEDIN", "EMAIL". Columns: "PRODUCTS" — "Data Collection", "Data Intelligence", "Decision Intelligence"; "SOLUTIONS" — "Lending", "Wealth", "Insurance"; "COMPANY" — "About Us", "FAQs", "Terms & Privacy", "Sitemap". Bottom: "© 2026 Meridian Pay House Analytics Pvt. Ltd.", "CIN: U74000HD2019PTC100001", "ISO 27001 CERTIFIED", "AICPA SOC 2 INDEPENDENTLY AUDITED".

## §10 Data Collection view (`#data-collection`)
Same header. "DATA COLLECTION" / "Streamline collection from trusted sources to boost conversions." / "UNLOCK ACCESS TO", then the large headline area left empty (it was blank on the source; do not invent copy). Footer as on home.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero headline reveal | load / in view | blank then visible; not caught mid-way | swipe mechanism: lime belt 0.9s cubic-bezier(.76,0,.24,1), text appears after 450ms |
| 2 | Client logo marquee | auto | verified | 30s per loop, linear, infinite, paused on hover |
| 3 | Lime block wipe over "The [ Stack ] That Makes It Possible." | scroll into view | verified (caught mid-reveal) | 0.9s wipe, text after 450ms |
| 4 | Solutions slider | auto | verified | every 4s, 650ms cubic-bezier(0.25,1,0.35,1), heading fade 0.28s |
| 5 | Case-study arrows | click | not observed | no fixed duration (scrollLeft) |
| 6 | Header hover | hover | no visible change | 250ms colour / background |
| 7 | Stack-card videos | in view | not playing | static cards |

## Responsive
Only desktop (1919×998) was observed. Fallback from source breakpoints: hero H1 40px and one column under 768px; stack cards and "Your way in" become two columns under 1024px and one under 600px; nav collapses to the logo and "▶ BUILD WITH US".

## What Does Not Exist
Cookie banner, chat widget, pricing, testimonials quotes, newsletter beyond the email field, working form submission, playing videos.

## Build
One `index.html`, inline CSS and JS. Swipe reveal with `IntersectionObserver` adding `.is-visible`; marquee with a duplicated track; slider with `setInterval(4000)`; views switched by the hash.

## Verify
Fifteen wordmarks in the strip; two case cards; four stack cards; two solution slides that auto-advance; four "Your way in" columns; footer legal lines exact; Data Collection view without a headline; no external requests.
