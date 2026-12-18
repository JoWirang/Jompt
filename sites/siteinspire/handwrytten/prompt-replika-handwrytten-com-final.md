# Driftless 12 — Handwritten Card SaaS, Home + Pricing (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds warm, illustrated SaaS marketing sites 1:1: pale cream backgrounds, big black serif headlines, orange-red buttons, teal accents and hand-drawn doodle illustrations.

## Goal
Build a 1:1 replica of Driftless 12 (driftless12.example), a fictional handwritten-notes service with card automation. One `index.html` with two views: the home page and the Pricing page (hash route `#/pricing`, reached from the nav item "Pricing"). Tab title: "Driftless 12 | Handwritten Notes Service and Card Automation". Observed 26 Nov 2026 in a live browser, desktop only.

## Rules
1. Copy text verbatim; do not paraphrase, change case or punctuation, or fix typos.
2. Do not change numbers or prices. The only prices: retail card $3.75; Business: Small Business $3.75/card, Professional $2.75/card, Enterprise Custom pricing; Consumer: 1 card $3.75, 10 cards $3.50/card, 25 cards $3.00/card, 50 cards $2.50/card, 100 cards $1.99/card, 500 cards $1.19/card.
3. Add nothing: no extra sections, badges, eyebrows, marquees or arrows.
4. Truncated sentences ("You Type", "We Write", envelope body, first testimonial, closing body, Pricing FAQ answers) stay truncated and are marked "[truncated]". Compressed page-data renders ("pen+ink", "atScale", "cardsordesign", "fromour customers.") are recorded as observed; do not pick or fix them.
5. Interaction model: the cookie banner appears on load and "Reject" was clicked; the "Want to learn more?" pop-up sits bottom-right and covers the envelope heading; the testimonial carousel reads "1 of 8" with prev/next (only slide 1 captured — do not invent slides 2–8); nav dropdowns were not opened.
6. Multi-page site: keep Home and Pricing as separate views.
7. Do not make fonts heavier than observed; colours and fonts are described in words, use CSS colour approximations and generic stacks (serif, sans-serif, cursive for the script wordmark).
8. Two bot-check widgets reported "Verification failed" on every load (uncleared); content comes from what visibly loaded. Do not render the widgets.
9. Photos are replaced with drawn placeholders of the same composition. No `<video>`, no external requests. Respect `prefers-reduced-motion` (the source has one such rule).

---

# Replica Specification

## §1 Identity
Name "Driftless 12"; logo: orange circle with a small white "h", wordmark in handwritten script. Palette: pale cream and white, orange-red buttons, teal accents, pale yellow envelope panel, dark charcoal footer with white text. Headings: large black serif (the word "or" in the card heading in script). Body: plain sans-serif. Doodle illustration style: dashed pen-path lines, small stars and dots; a teal robot pen in the pop-up.

## §2 Header
Logo left; nav "Business" (dropdown), "Features", "Integrations" (dropdown), "Pricing", "Resources" (dropdown), "About" (dropdown); right: "Sign In" and orange-red button "SIGN UP". On Pricing, "Pricing" is underlined.

## §3 Cookie banner
"This website uses cookies to ensure you get the best experience on our website." Buttons "Accept" and "Reject" ("Reject" clicked).

## §4 Hero
H1 "Your words. In pen + ink." Strapline "Handwritten. AI-powered." Button "START WRITING". Strip "Connections atScale!". Right: a fan of handwritten greeting cards on pale cream with a dashed pen-path line.

## §5 How it works
Heading "HOW IT WORKS". Steps:
- "You Type" — "Simply type your note, or use our AI to perfect your message. Then choose from our beautiful selecti" [truncated]
- "We Write" — "Driftless 12 uses custom-designed handwriting robots that hold real pens to write out the notes in th" [truncated]
- "Stamped and delivered for you!" — "We send all notes via First Class postage. Domestic postage and delivery in the US and Canada. We also deliver to 190 other countries. Sending real cards online has never been easier!"
Button "MORE FEATURES".

## §6 Envelope panel
Large pale-yellow envelope shape. Heading "Choose from our cards or design your own." Body "Over 100 designs to choose from or design your own. Our online card customizer makes it simple. All" [truncated]. Button "OUR CARDS".

## §7 Resources
Heading "Driftless 12 Resources". Intro "As the world leading handwriting service, we are always writing on the power of handwritten outreach. Here are some of our latest thoughts." Articles in order:
- "AUG 27, 2026" — "Best Handwritten Card Service-Top 10 Companies Compared for 2026"
- "NOV 1, 2023" — "Sending Handwritten Notes Using a CRM Platform and Driftless 12"
- "JUL 27, 2026" — "How to Send Handwritten Cards with an AI Assistant"
- "JUN 30, 2025" — "How to Set Up Birthday Card Automations"
Button "MORE RESOURCES".

## §8 Testimonials
Heading "Written words from our customers." Carousel "1 of 8", prev/next. Slide 1: "I always want to send thank you cards, but I typically don't get around to it. Until now. Driftless 1" [truncated] — "RENN OKAFOR".

## §9 Closing section + pop-up
Heading "Your words. In pen + ink." (repeated). Body "Companies of all sizes use Driftless 12 to scale their outreach. We make it easy with our web site, a" [truncated]. Button "BUSINESS INTEGRATIONS".
Pop-up bottom-right: "Want to learn more?" / button "BOOK A DEMO!" / link "No Thanks", with a small teal robot-pen illustration. Round orange chat button bottom-right ("Toggle Customer Support").

## §10 Newsletter + footer
Cream band: "Subscribe to our newsletter", email field "My Email" (required), hidden honeypot "Please leave this field empty.", button "SUBSCRIBE". Dark charcoal footer with a seal/badge image. Columns: "Company" — "Business", "Gift Cards", "Pricing", "Trust Center", "Affiliate Program"; "Connect" — "100 Example Way" / "Suite 134" / "Fernbrook, ST 00000" / "Phone: +1 (555) 010-0000" / "Email: hello@driftless12.example"; "App" — two app-store icons; social icons (six, no text labels). Bottom: "Sign In", "SIGN UP", "© 2026 Driftless 12. All Rights Reserved.•" / "Privacy Policy" • "Terms of Use" • "The Driftless 12 Guarantee" • "FAQ" • "API".

## §11 Pricing view
- Hero on cream: H1 "Pricing + Plans". Body "Driftless 12 works with both businesses and consumers to provide a solution that fits your specific needs. Find a cost-effective consumer plan for personal use, or explore our business plans for high-volume orders with fixed rates." Button "BROWSE OUR COLLECTION". Line "Cards retail at $3.75. Discounts lower pricing to $1.19 or even less. Postage extra." ("$1.19" underlined). Right: teal card on a stand with a "$" tag, a shopping bag of coins, an orange pipe.
- "Business Plans": "Small Business" — "For small teams getting started" — "$3.75/card" — "Includes: 1 user, 100 cards per month, Standard card designs, US & Canada delivery" — "GET STARTED"; "Professional" — "For growing teams" — "$2.75/card" — "Includes: 5 users, 500 cards per month, Custom card designs, US, Canada & International delivery, Priority support" — "GET STARTED"; "Enterprise" — "For large organizations" — "Custom pricing" — "Includes: Unlimited users, Unlimited cards, Dedicated account manager, Custom integrations, SLA & priority support" — "CONTACT SALES". White cards, dark text, orange-red buttons.
- "Consumer Plans": "For personal use" — retail line repeated — table: 1 card $3.75; 10 cards $3.50/card; 25 cards $3.00/card; 50 cards $2.50/card; 100 cards $1.99/card; 500 cards $1.19/card.
- "Frequently asked questions": "How does Driftless 12 work?", "What is the delivery time?", "Can I send cards internationally?", "Can I use my own handwriting?", "What is the Driftless 12 Guarantee?" (answers not captured).
- Same footer.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | "Want to learn more?" pop-up appears bottom-right | scroll, home | Verified | not recorded |
| 2 | Cookie banner appears at bottom | load, home | Verified | not recorded |
| 3 | Testimonial slide change | prev/next | Not observed | not recorded |
| 4 | Dashed pen-path illustration moves | display | Not observed (source CSS has floatY 4s ease-in-out infinite, spinner 20s linear infinite, scrollText 30s linear infinite; mapping unknown) | not recorded |
| 5 | Nav dropdowns | click | Not observed | not recorded |
| 6 | START WRITING / SIGN UP flow | click | Not observed | not recorded |
Measured transitions in source CSS: color .3s linear, opacity .3s linear, all .3s cubic-bezier(.5,0,.5,1).

## Responsive
Desktop only observed (1919×998). Source breakpoints include 768, 1024 and 1200px; stack columns below 768px.

## What Does Not Exist
Other prices, filled forms, sign-in, purchases, testimonial slides 2–8, FAQ answers, content of other nav pages.

## Build
One `index.html` with inline CSS/JS; hash routing between Home and Pricing; drawn placeholders for photos; cookie banner, pop-up and carousel counter functional; no external resources.

## Verify
- Both views reachable; "Pricing" underlined on Pricing.
- All prices exactly as listed; truncated texts end with "[truncated]".
- Carousel shows "1 of 8" and does not invent slides.
- No `<video>`, no http URLs; reduced-motion disables the gentle float.
