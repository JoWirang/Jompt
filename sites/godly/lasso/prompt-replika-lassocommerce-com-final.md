# Rivulet Ceramics East — Checkout & Payment Orchestration SaaS Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a clean, white, fintech landing page exactly as observed: static, verbatim, no invented motion.

## Goal
Build a 1:1 replica of the Rivulet Ceramics East homepage (rivuletceramicseast.example, observed live 27 Nov 2026), a fictional checkout and payment-orchestration platform: visual checkout builder with upsells, global payments and checkout-as-a-service. One self-contained `index.html`. "Pricing" is an anchor on the same page, not a separate page; the footer "About" link scrolls back to the top.

## Rules
- Copy text verbatim, including the joined words and cut-off sentences: "Checkout as aService.", "You havequestions,", "we haveanswers.", "Women’s Hoo…", and the five truncated sentences listed below. Do not complete or fix them. Write capitals as they appear; do not use CSS text-transform.
- Keep numbers exactly: "$375.00", "$120.00", "7.35%", "12.65%", "937", "65.43%", "1,432", "Strata 45% Whirl 30% Aldyn 18% NXI 7%", "400+", "$149", "$199", "-25%", "1%", "$5M/month", "$40.00", "$160.00".
- The site is honestly static: no load fade, no scroll reveal, no parallax, no hover change on the nav, no logo-strip drift. Build no motion.
- Do not build the cookie banner (it exists on the source but is documented only). Do not invent FAQ answers: the six questions render closed and do nothing.
- All buttons ("Book a call", "Get Started", "Contact Sales", "Get in touch") and the "Email" field are non-functional.
- Product photos (cream chair, brown leather backpack, others) become neutral labelled placeholder boxes; payment logos render as text.
- Colours (measured from the stylesheet): white background `#ffffff`, black text `#000000`, bright button blue `#156be7`, pale blue-grey feature panels (`#f1f6fd` / `#f7f7f8`), large bright-blue panel near the footer, small grey labels, colourful payment marks (red/yellow circles, pink `#eb2866`, orange, green tick). Headlines: tall, elegant, high-contrast serif with swash capitals; body: smaller plain rounded dark sans. Use generic font stacks. Pill radius 999px, cards 12–16px, container max-width 1200px, single breakpoint at 1200px. The only CSS duration is a 150ms colour transition that maps to no observed motion.
- Desktop only was observed.

---

# Replica Specification

## §1 Identity
Rivulet Ceramics East — checkout and payment orchestration for e-commerce merchants. English. Live, no login.

## §2 Header
Nav: "Platform", "Payments", "Orchestration", "CaaS", "Pricing", "Get in touch", "Book a call" (pill). No dropdowns, no hover change.

## §3 Hero
Two product cards with a large headline, subtext and CTA in the middle, a cactus illustration and a payment-logo strip below.
- Left card: "Chair", "$375.00", "32 mins ago", "Trail A", "Trail B". Right card: "Backpack", "$120.00", "1 hr ago".
- Badge "New" — "Launching smart routing". Headline "The new frontier of" / "digital commerce". Subtext "Visual checkout builder with built-in upsells, global payments, and checkout-as-a-service flexibility". CTA "Book a call". Line "Seamless integration across all your apps".
- Logo strip, in order: "checkpoint.example", "strata", "iBANQ", "Whirl", "Mastergrid", "Kalma.", "Gee Pay", "Orchard Pay", "nxi", "aldyn", "PayPost".

## §4 Feature panels
Row 1:
- "Checkout", "your way." — "Boost your profit margin." — "Customize your cart and checkout flow to match your brand and boost conversions." — "Conversion Rate", "7.35%", "12.65%".
- "Scale", "without", "limits." — "Route payments across multiple providers as you grow." — "937" "Sales", "65.43%" "CVR", "1,432" "Impressions".
Row 2:
- "Grow", "revenue", "with insights." — "Advanced sales insights to see where customers fall off." — "Blue Jeans" "$121.00", "Men’s Shirt" "$59.99", "Women’s Hoo…" "$89.00".
- "Protect", "revenue", "from any threat." — "Fraud detection and chargeback management built in." — "Women’s Jacket", "Beanie", "Sneakers".
- "Earn", "more", "from every sale." — "Add upsells, order bumps, and subscriptions to any builder."

## §5 Routing / volume strip
"Send volume." "We can handle it." — "Strata 45% Whirl 30% Aldyn 18% NXI 7%" — "Smart scaling" "Spread volume across processors. Scale without depending on one." — "400+ payment methods" "Offer 400+ payment methods matched to your customers' location and habits."

## §6 Smart routing
Checkout preview "Sneakers $160.00 32 mins ago Trail A Trail B Rule B Rule A". "Smart routing" — "Automatically send traffic through personalized trails." — "No transaction left behind." — "With hundreds of payment methods available, Rivulet Ceramics East" / "facilitates smart routing for every, transaction based off of customizable rules." / "Using the right payment service provider at the right time increases your approval percentages and e" [cut off].

## §7 Orchestration
"Checkout as aService." — "From Shopwell to custom sites — you choose the builder, we’ll handle the checkout." Tabs "Online Payments", "Checkout Flow", "Orchestration Engine". Points "Distribute transactions across multiple merchant accounts.", "Auto-switch providers to avoid downtime.", "One dashboard for all payment methods." Tabs "Fraud and Risk", "Chargeback Management", "Customer Insights". Transaction card "Cactus Shirt", "Mastergrid", "$40.00", "London, UK", "Approved", "Fallback", "Rerouted".

## §8 Pricing (anchor `#pricing-mobile`)
"Pricing that pays for itself" — "Everything you need to convert more and lose less." Toggle "Annual" "-25%" / "Monthly"; "1% fee per transaction".
- Growth: "$149" (struck "$199"), "per store/month, billed annually", "For new and scaling e‑commerce businesses:", "Smart failover routing", "Upsells, downsells & order bumps", "Subscription billing", "100+ payment methods", "Analytics dashboard", "Fraud protection", "Shopwell, BuzzCommerce, Weblayer", "Get Started", "Fee rate based on volume".
- Enterprise: "Custom", "For merchants doing over $5M/month in volume:", "Everything in Growth", "Lower fee per transaction", "Contact Sales".

## §9 FAQ (closed, answers unobserved)
"You havequestions," / "we haveanswers." — "Book a call if you're looking for something more!" Questions: "How does Rivulet Ceramics East work?", "Does Rivulet Ceramics East come with payments?", "Can I bring my own merchant account?", "What is payment orchestration?", "How does Rivulet Ceramics East increase my profit margin?", "Why should I split test my cart and checkout?"

## §10 Getting started
"Sync." — "Getting started is easy, simply follow the steps below to increase your revenue."
1. "Create Account" — "Create your account and safely connect your current payment processing accounts or apply for new mer" [cut off]
2. "Customize Checkout" — "Design and build your cart and checkout flows to match your brand. Add optimizers to increase your A" [cut off] — "Optimizers: Upsells, Down Sells, Order Bumps, Subscriptions"
3. "Set Payment Rules" — "Easily route payments based on individual customers to increase approvals. Split volume between proc" [cut off]
"Get Started".

## §11 Closing + contact panel
"Rivulet Ceramics East powers your entire checkout flow. From global payment methods to individual consumer insights, get the tools and analytics you need to make better decisions. One checkout, every channel." Large bright-blue panel with an "Email" field and "Contact Sales".

## §12 Footer
Four columns "Product", "Learn", "Company", "Socials". Links: "Platform", "Payments", "Orchestration", "CaaS", "Pricing", "FAQs", "User Guide", "Book a demo", "Resources", "About", "Privacy Policy", "Terms of Service", "Acceptable Use Policy", "Service Level Agreement", "Subprocessor Appendix", "Facebook", "Instagram", "X", "LinkedIn", "Cookie Policy".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Load fade/slide/loader | load | not observed — everything already in place |
| 2 | Scroll fade-in / parallax | scroll | not observed — instant |
| 3 | Nav hover | hover ×2 | not observed — no change |
| 4 | Logo strip / hero card drift | auto | not observed — static for minutes |
| 5 | FAQ expand/collapse | click | not tested |

## Responsive
Desktop only observed; the stylesheet has a single 1200px breakpoint. Stack panels to one column below 900px.

## What Does Not Exist
No separate Pricing or About page, no dropdowns, no motion, no FAQ answers, no working form, no cookie banner in the build.

## Build
One `index.html`, inline CSS (and minimal JS only for the anchor), placeholder product boxes, text logos, generic font stacks, `prefers-reduced-motion` honoured.

## Verify
- Joined words and [cut off] sentences are exact; numbers match.
- "Pricing" scrolls to `#pricing-mobile`; "About" returns to top; nothing animates; no external requests.
