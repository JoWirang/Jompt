# Northstack Press — AI Product Adoption Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bright SaaS marketing sites: rounded heavy headlines, a faint grid, colourful product ribbons, dashboard mock-ups and a dark navy footer.

## Goal
Rebuild the site of Northstack Press, a fictional AI platform for in-app user onboarding (northstackpress.example), as one `index.html`: home, `#/pricing` ("Pricing - Northstack Press"), `#/blog` ("Northstack Press Blogs - Dive into Product Insights, Strategies, and Best Practices") and an identical custom 404 for `#/about`, `#/contact`, `#/careers` ("Page Not Found | Northstack Press").

## Rules
- Copy text verbatim; keep prices and counts. Write "in US dollar or euro", never currency codes.
- FAQ answers were not read: show questions only.
- Keep the cookie dialog; its buttons close it.
- Photos, avatars, abstract artwork and the QR code are labelled placeholders; build interface mock-ups (chat panel, tour builder, boarding pass).
- No loader, no video.
- Use a generic rounded sans.

---

# Replica Specification

## §1 Colours and type
White with a faint light grey grid; navy #071331; body grey #6B7280; blue #2E6BFF, violet #7C5CFF, orange #FF8A3D, pink #FF5C8A accents. H1 up to 70px, -2px tracking, line-height 110%. Radii 20px, 16px, 8px.

## §2 Header (sticky white)
"Northstack Press"; "Products" (dropdown), "Use Case", "Pricing", "Customers", "Resources" (dropdown), "Integrations" (dropdown), "Log in", outline "Book a demo", dark "Try for free".

## §3 Home
1. Hero "Turn static onboarding into real-time guidance.", sub-line about an AI-powered platform for growing SaaS companies, dark "Book a demo", large abstract blue ribbon at left; dashboard mock-up with chat panel "Hey Nora👋", "What would you like to know?", "Ask Northstack Press AI...", "Gridly", "Sam", "Dashboard", "Odette, Product @northstackpress".
2. Six feature tabs: "Action based guidance / Product Tours", "Autonomous Onboarding / Checklists", "AI-powered guidance / Resource Center", "Collect product insights / Surveys", "Keep users informed / Announcements", "Post product updates / Changelog Posts".
3. Trust strip (faded edges, slow drift): "Trusted by the 1000+ best product teams", "4.9/5 - 2.5K Followers", "Northstack Press reviews on StackRank", StackRank and Launchboard badges; Shipwise, Credence, Chefzen, Ledgerleaf, Mailfizz, Solofolk, Vibrant, AB Zest, Large Cart, Paygate.io.
4. "Create Tours in Seconds with Northstack Press AI": "Northstack Press AI builds your tour with your selection or flow", "Onboard and guide users from day one", "Customize design for a native look and feel", "Book a demo".
5. "Target it to the right users at the right time": "Audience", "Page Targeting", "Triggers", "Book a demo".
6. "Analyze your published experiences metrics": "Capture feature usage automatically", "Identify why & where users drop off", "Create actions based on your product analytics", "Book a demo" (chart areas mostly empty grid).
7. "Real Teams. Real Results. Powered by Northstack Press.": "53% Faster User Activation" (chefzen), "6x Faster Feature Launch" (ABZest), "#1 Tour completion rate on record" (Altaris; "Théo Delmas-Faure, Training & Documentation Lead at Altaris"), "28 nudges shipped in a single month" (FILESTEP), "4x Faster customer education" (hivemesh), "20x More Users Reached" (recollect); "Read all stories".
8. "Try Northstack Press Free for a Month" / "Discover how you can transform your onboarding with experts from Northstack Press in 30 mins" / "Book a demo"; boarding pass "Onboarding Pass", "FERROW FRW", "PRODUCT-LED GROWTH PLG", "FLIGHT NUMBER US2611", "DATE Thu, 26 Nov", "ONBOARD" + live local time, "Book your demo!", QR placeholder; badges "Easiest To Use Summer 2024", "Momentum Leader Winter 2026", "High Performer Spring 2025".
9. "Design, Build, and Launch Onboarding Experiences in Minutes": "Design onboarding flows visually", "Let AI build your tour in seconds", "Generate Tour with AI", "2 steps"; tour builder "Tours / Enable Teams in Gridly", "Preview", "Target & Publish", "Conditions", "3 rules", "Add rules", "Add action", connected tour cards, orange-pink ribbon at left.
10. "Powerful Integrations": Amplo, Mixmeter, Segmenta, Slate Chat, Frameform, HubSpire, Intercall, PostHound.
11. "Create your own design system": "Main Branding Meridian", "Dark Mode Internal", "Light Mode Waltham"; tour card "Chloé", "CPO @northstackpress", "Welcome! Let me show you around 😆", "Next".
12. "A tool for the whole team.": tabs "I work in product", "I work in marketing", "I'm a designer"; "Lise Aubert, CPO @northstackpress", "Manon Reyre, Head of Growth @northstackpress", "Inès Colbert, Senior Product Designer @northstackpress".
13. "Frequently Asked Questions": "What is Northstack Press?", "How quickly can we see impact after implementing Northstack Press?", "Can Northstack Press target guidance to specific users and pages?", "Will Northstack Press actually reduce support workload?", "How do we measure and improve performance in Northstack Press?", "How does Northstack Press handle multilingual experiences?", "How does Northstack Press integrate with our current stack and data?", "Can we keep it on-brand and continuously improve with Northstack Press?". Seen fragments: "Most teams see lift in less than 3 weeks", "80% self-service", "halving onboarding durations".
14. "Get the best user experience today." / "Increase user Northstack Press, engagement and retention with the best user experience." / "Book a demo".
15. Footer (navy): "Northstack Press", "© 2026 Northstack Press", "Built with 💙 in Europe."; EXPLORE ("Book a demo", "Pricing", "Customer Stories", "Integrations", "What's New? 9+", "Chrome Extension"); FEATURES ("Product Tours", "Northstack Press AI", "Announcements", "Hints", "Surveys & NPS", "Changelog", "Checklists", "Success Tracker"); RESOURCES ("Blogs", "Best Practices", "Installation", "Documentation", "Glossary", "Tools", "Feedback"); COMPARISON ("All Comparisons", "Northstack Press vs Appwave", "… vs Userwing", "… vs Gecko", "… vs Intercall", "… vs Pendio", "… vs Product Berries"); LEGAL ("Terms of Service", "Privacy", "Cookie Policy"); BACKED BY ("Starforge", StackRank, "SOC 2", LinkedIn, Launchboard, StackRank, Analyst Circle, X).

## §4 Pricing
"Guide users before they ask. Answer them when they do."; toggle "Monthly" / "Yearly Save 20%" (Yearly selected). "Northstack Press SUITE" "$429 /mo, billed annually, $536 monthly", "2,000 monthly active users · 2,000 included"; "Northstack Press" "$79 /mo, billed annually, $99 monthly", "200 AI requests / month · 200 included"; "Enterprise" "100k+ MAU, SSO/SAML, SLA, CRM sync, custom invoicing, security review.", "Talk to sales"; sliders; expanders "MAU pricing beyond what's included", "AI request pricing beyond what's included"; "Trusted by the 1000+ best product-driven folks"; "Pick one or both"; "Frequently asked questions" (one-month free trial for both, "no card required", payment "By card or bank transfer through PayRail, in US dollar or euro"); "Not sure what to pick? Book a personalized demo with us."

## §5 Blog
"All Blogs", "Explore by categories": "SaaS", "Retention", "Northstack Press", "Product Management", "Product Discovery", "Product Updates", "Onboarding", "Aha Moment", "Interviews", "Success Stories". Cards: "AI Onboarding Northstack Press Comparison : Which one is best for SaaS in 2026?" (SaaS, Oct 20, 2026, LUCAS MERIDIAN); "Customer Engagement Survey Guide for SaaS Teams in 2026" (Retention, Sep 1, 2026, SAMI DARO); "How to Measure Product-Market Fit in SaaS in 2026" (Product Discovery, Aug 25, 2026, LUCAS MERIDIAN).

## §6 404
"Oops! It seems you've wandered off the path 🤔" / "You've reached a page that doesn't exist in the Northstack Press universe. Don't worry, it happens to the best of us. Let's get you back on track!" / "Go to Homepage"; floating labels "?????????", "🔎🔎🔎🔎🔎", "Where am I?". Header and footer stay.

## §7 Cookie dialog (bottom centre)
"We use cookies to understand how people use northstackpress.example, including session recordings, so we can improve it. Without them we only count visits anonymously.", "Cookie policy", "Reject", "Accept".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Cookie dialog | load | verified |
| 2 | 404 labels float | time | verified |
| 3 | Sections reveal | scroll | verified |
| 4 | Boarding time follows the clock | time | verified |
| 5 | Trust strip drifts with faded edges | time | motion untimed |
No durations exist in the source CSS.

## Responsive
Breakpoints 767/809/1279px; containers 1000–1280px; H1 36/50/70px.

## What Does Not Exist
Prices on home, loader, playing video, about/contact/careers pages.

## Build
One `index.html`, inline CSS/JS, hash views, labelled placeholders. Reduced motion: no drift, float or reveal.

## Verify
- Yearly is selected and shows $429 / $79; Monthly shows $536 / $99.
- The three 404 routes are identical.
