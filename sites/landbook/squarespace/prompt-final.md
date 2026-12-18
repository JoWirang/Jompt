# Solstice Works 71 — Website Builder Product Site (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the Solstice Works 71 website-builder homepage and its Pricing page exactly as observed on 27 Nov 2026.

## Goal
One self-contained index.html with two views (Home, Pricing). All copy comes verbatim from the observation (spesifikasi.md); nothing is invented, truncated text stays truncated.

## Rules
- Copy verbatim. Do not add pages, prices, statistics, testimonials or answers that were not observed.
- Every photo or video becomes a labelled CSS panel; no `<video>` and no external images, fonts or scripts.
- Prices are the annual prices only; the "Pay monthly" toggle exists but monthly prices were never seen — show a note instead of numbers.
- FAQ answers were never opened: accordions open to the note "Answer not verified on the source."
- Header menus (PRODUCTS, SOLUTIONS, RESOURCES) were not opened: render them as buttons with chevrons and no panels.
- The currency selector is written descriptively as "US dollar".

---

# Replica Specification

## §1 Identity
- Solstice Works 71 — https://solsticeworks71.example. Website builder, domains, commerce and AI. English.
- Tab title: "Website Builder – Easily Create Your Own Website — Solstice Works 71".
- No loader, no cookie dialog, no pop-up.

## §2 Global Design
- Dark hero (dark red-brown floral photograph), white sections below, black footer.
- Near-black #1a1a1a ink, white, greys; large tight display headline (letter-spacing -0.06em, line-height 1.04).
- Buttons: white "GET STARTED" on dark, black on light. Generic sans-serif stack.

## §3 Header
- Sticky. Wordmark "Solstice Works 71" left; "PRODUCTS", "SOLUTIONS", "RESOURCES" with chevrons; "LOG IN" and "GET STARTED" right.
- Transparent with white text over the hero; becomes a solid black bar over light sections (background-color 0.5s cubic-bezier(.165,.84,.44,1)).

## §4 Hero
- H1 "A website makes it real". Three stacked website mock-ups: dark agency site (left), pale "BOTANICA" site ("floral design & house plants", "8 harbor row, new york ny") in the middle, "BOROUGH BARBER" (right).
- White "GET STARTED" + "Start for free. No credit card required."; "Previous" / "Next" controls (only slide 1 seen).

## §5 Stats
- "Join millions of entrepreneurs who run their business on Solstice Works 71."
- "14M+ — Entrepreneurs Served", "$36B+ — Earned by Entrepreneurs", "200+ — Countries & Territories" (count up on entering the viewport; card reveal 1.2s cubic-bezier(.23,1,.32,1)).

## §6 Grow your business
- H2 "Grow your business" / "You deserve a website that can do it all."
- Tabs: "Services", "Online Store", "Invoicing", "Scheduling", "Donations", "Memberships", "Blog", "Portfolio".
- Cards: "Offer services — Promote your experiences and offerings, collect attendee information, and get paid for your work. Great for: Camps · Consultants · Event Organizers"; "Sell products — Merchandise your products, accept payments, manage orders and shipping, and more. Great for: Artisans · Retailers · Limited Releases"; "Invoice clients — Legitimize your business and get paid with professional proposals, contracts, and invoices. Great for: Contractors · Freelancers · Event Planners"; "Get booked — Seamless appointment booking, automated calendar management, and integrated payments. Great for: Beauty Professionals · Wellness Providers · Photographers"; "Collect donations — Create fundraising campaigns, accept donations on your website, and send donors targeted emails. Great for: Advocacy Groups · Non-profits · Fundraisers"; "Monetize your content — Offer exclusive access to your work, earn recurring revenue, and engage with your community. Great for: Instructors · Content Creators · Community Leaders"; "Post your ideas — Launch a blog, grow your readership, and add paywalls to monetize access. Great for: Food Writers · Wellness Coaches · Travel Influencers"; "Showcase your work — Build a portfolio website to highlight projects, share your story, and help clients get in contact. Great for: Designers · Photographers · Artists & Illustrators".
- Controls "Previous", "Next", "Pause".

## §7 Everything you need on one platform
- "Power your day-to-day with all the tools and AI guidance you need to manage your business, seamlessly."
- Nine cards: Extensions; Solstice Works 71 Payments; Solstice Works 71 Capital; Analytics; Website Editing; Design Intelligence; Business Email ("…with Business Email from Inbox Suite."); Domains ("Register your dream domain. Free WHOIS privacy, SSL, and premium DNS included."); Search & AI Optimization — each with the verbatim line from the spec. "Previous slide" / "Next slide".

## §8 Getting started has never been easier with AI
- "No experience required." Cards "Sketchplan AI Builder — Answer a few questions and let our AI website builder do the rest. Build with AI" and "Professional Templates — Crafted by our designers, customized by AI—just for your business. Browse website templates". Footnote "Sketchplan AI, one of Timeline Weekly's Best Inventions of 2025*".

## §9 Domains
- "Find the perfect domain for your website"; field "Start your search here" + "Search"; "Already have a domain?" "Transfer your domain".

## §10 Customer sites
- "Trusted by 14 million entrepreneurs worldwide"; "Websites made with Solstice Works 71" / "This section contains a list of websites created using Solstice Works 71." — a black band with a scrolling list of 37 customer site names (stand-ins client1.example … ).
- Display text "Made with / Solstice Works 71" over a dark unrendered image panel.

## §11 FAQ and CTA
- Accordions: "How to build a website", "Frequently asked questions", "24/7 Support".
- "Start your free website trial today" / "No credit card required. Cancel anytime." / "GET STARTED".

## §12 Footer
- "A website makes it real"; "We are an domain-authority accredited registrar."
- Columns Products, Solutions, Resources, From Solstice Works 71, Programs, Support, Company, Follow (verbatim lists in the spec).
- "*From Timeline Weekly. © 2025 Timeline Media LLC. All rights reserved. Used under license."; "English", "US dollar", "Terms", "Privacy", "Security Measures", "Sitemap", "© 2003–2026 Solstice Works 71, Inc."

## §13 Second View — Pricing
- White header with black wordmark. H1 "Beautiful websites" (fades grey → black on load). "Free for 14 days. Pay annually to save up to 36%."
- Toggle "Pay annually" (selected) / "Pay monthly".
- "All plans include: Built-in AI tools, Secure hosting, Unlimited bandwidth, Selling functionality, Industry-leading design".
- Basic "$12 /mo — Publish your personal or business website with the essentials."; Core "$17 /mo — Start selling with a foundation for service businesses." ("Recommended"); Advanced "$25 /mo — Scale with the lowest fees to optimize operations." Each with "GET STARTED" and its verbatim feature list; "VIEW FULL FEATURE LIST".
- "Frequently asked questions" with the 12 questions; "24/7 Support": "Help Center — Get help from our award-winning Customer Care team.", "Webinars — Free online sessions to learn the basics and refine your skills."

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Header | Transparent → solid black bar | VERIFIED | 0.5s cubic-bezier(.165,.84,.44,1) |
| 2 | Scroll | Stats | Count-up to 14M+ / $36B+ / 200+ | VERIFIED | card reveal 1.2s |
| 3 | Scroll | Customer site list | Scrolling list | VERIFIED | not timed |
| 4 | Load | Pricing heading | Grey → black fade | VERIFIED | not timed |
| 5 | Click | Hero slides 2–3 | Slide change | NOT VERIFIED | — |
| 6 | Click | Grow tabs | Card change | NOT VERIFIED | — |
| 7 | Click | FAQ accordions | Open | NOT VERIFIED | — |
| 8 | Click | Pay monthly | Monthly prices | NOT VERIFIED | — |
| 9 | Load | Loader / cookie dialog | — | DOES NOT EXIST | — |

## Responsive
- Breakpoints 744 / 1020 / 1280 / 1440; cards collapse to one column under 744px.

## What Does Not Exist
- No loader, cookie dialog, pop-up or sign-in wall; no monthly prices; no email, phone or postal address on home or pricing.

## Build
- Single index.html, inline CSS and JS, generic font stacks, Home/Pricing views, sticky header colour change, count-up stats, working tabs that only switch highlight, honest notes for unverified behaviour; motion disabled under prefers-reduced-motion.

## Verify
- Every quoted string present; no external requests; no `<video>`; no monthly price numbers.
