# Metrik Craft — Venture Capital Firm Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, white-dominant editorial sites for investment firms, with large display headings, mono labels and slow logo marquees.

## Goal
Build a 1:1 replica of the Metrik Craft site, a fictional venture capital firm that invests early in visionary founders and stays with them through every stage of growth. Deliver one `index.html` home page; inner pages (Approach, Portfolio, Team, Insights, Careers, Privacy Policy, Terms) are documented below and may be built as hash views. Copy is English and verbatim.

## Rules
- Copy every text verbatim; do not fix typos, numbers, capitalisation or punctuation. Truncated texts end exactly where observed ("..." / "…").
- No images: use labelled CSS placeholders. No `<video>`: the hero video is a labelled panel; "Play Video" shows "Unable to play media."
- No loader, no cookie banner, no pop-up on load, no verification banner.
- No pricing page, no Product/Platform page, no Contact page, no price, plan or currency anywhere. PRE-SEED / SEED / SERIES A / SERIES B / SERIES C+ / TOKEN are stages, not prices.
- Never invent unrecorded answers, names or paragraphs; show an honest "not recorded" note instead.
- Palette (measured): white #ffffff, off-white #fafafa, deep indigo ink #150f3a, near-black #222222, blue accent #0083ff. Fonts: a neutral grotesque display sans (weights 480/520) and a mono for labels; use generic stacks.
- Hover transitions 300ms (colour, background, border, opacity); arrow controls transform 200ms.

---

# Replica Specification

## §1 Identity
Logo "Metrik Craft" (aria "Back to homepage"). Nav, in order: "Approach", "Portfolio", "Team", "Insights". No CTA, no search. Page title "We're brighter together | Metrik Craft".

## §2 Hero
H1 "We're brighter together." Subtext "We invest early in visionary founders who are building the future — and we stay with them through every stage of growth." Buttons "Meet our portfolio", "Meet our team". Video card: "By founders, for founders", "2:14", "Play Video", placeholder "Watch video thumbnail".

## §3 Press strip
Looping marquee, duplicated: "HRV", "TLJ", "Fortress", "Venture Quarterly", "Bellwether", "hooray! money", "FORTUNA".

## §4 Intro Approach
H2 "We invest where the world is bending." Text "We invest early in visionary founders who are building the future — and we stay with them through every stage of growth." Sub-headings "Founders who see the market, not a product.", "Complexity as a moat.", "Foundational systems in transition." Link "Meet our portfolio".

## §5 Portfolio carousel
H2 "Brighter together. Our portfolio companies are leading the way." Cards: "Vectorial" / "A data platform for hardware engineering."; "Ledgerwell" / "A consumer tax and financial wellness platform."; "KESTREL" / "An AI robot for warehouse packing and sorting."; "PRISMA" / "A proactive AI desktop that acts first"; "Groundline" / "Business identity verification and risk platform." Controls "Go to previous slide", "Go to next slide".

## §6 Team
H2 "The team. Our operators are our edge." Text "We've been here. We know what it takes to build a generational company — and we've helped founders navigate their hardest moments." Names: "Calder Rook" / "CO-FOUNDER, MANAGING PARTNER", "Corin Rook", "Kael Amaro", "Lio Parrish", "Bram Mercer", "Cleo Vance", "Milo Hartwell", "Morgan Bellamy", "Rowan Smythe", "Sera Tomlin", "Wren Chavell" (photo strip duplicated three times). Link "Meet the Metrik Craft team".

## §7 Support tabs
H2 "More than capital. Propulsion is the unfair advantage." Tabs "Product", "Revenue", "Talent", "Brand", "Data", "Legal & Ops" with panels: "Know if your product is winning against competitors." / "Get to repeatable revenue faster with hands-on go-to-market support." / "Build the team your next stage needs — not just the one you have today." / "Turn your narrative into market momentum. Get known before you need to be." / "Build the data foundation that enables you to make quick decisions and scale." / "Get the structure right for the stage ahead. Avoid the mistakes that slow companies down later."

## §8 Testimonials, insights, press
- H2 "Founders who've been there, because we have." Quotes (truncated as shown): "Metrik Craft has been a tremendous partner to Readied since day one. They've worked with us across..." — "Cory, Readied"; "Metrik Craft has been a true partner from the start — they know the challenges of building a compa..." — "David, Stillhouse Mixers"; "Metrik Craft's commitment to its portfolio companies extends far beyond the initial investment. They..." — "Jesse, Stowly"; "Metrik Craft is much more than an investor to us; they've been an integral part of our journey sin..." — "Anu, Labworks"; "We've been through every stage of company building with Metrik Craft and they've been there for us..." — "Max, Tidal Health".
- H2 "Latest insights. Turning experience into insights." Cards: "How Vectorial Is Changing Hardware Engineering and America's Ability to Build"; "The Hardware Intelligence Platform Bringing AI to the Factory Floor | Cam Mercer..."; "Who Verifies the Agents? Jonah Avery, co-founder and CEO, Groundline"; "The Future of Security is Data Security | Liza Norrell, founder & CEO, Spyglass". Categories "INVESTMENT UPDATES", "PERSPECTIVES".
- H2 "In the press." Same logo strip.

## §9 Footer
Links "Approach", "Portfolio", "Team", "Insights", "Careers", "Investor login". "Press inquiries: hello@metrikcraft.example". "Find us on LinkedLine", "Find us on X/Chirp", "Find us on Snapgram". Description "Metrik Craft is a venture capital firm that invests early in visionary founders building through structural shifts that create new markets and opportunities." Offices: "NY" / "41 Example Street, 6th floor" / "New York, NY 10003"; "SF" / "11 Sample Street, Suite 130" / "San Francisco, CA 94104"; "LA" / "18 Placeholder Avenue, Suite 20" / "Los Angeles, CA 90067". Newsletter "Metrik Craft NEWSLETTER" / "Our roundup of startup news, insights and advice delivered to your inbox." field "Email Address" (placeholder "Your email address"), button "Submit" (disabled). Two copyright lines: "©2026MK. ALL RIGHTS RESERVED." and "© 2026 Metrik Craft. ALL RIGHTS RESERVED." Links "PRIVACY POLICY", "TERMS OF USE", "SITE CREDIT", "REQUEST AI SUMMARY". Badge "2024 Best Places to Work".

## §10 Inner pages (summary)
- Approach: H1 "We invest where the world is bending."; tags "AI APPS", "AI INFRA", "BLOCKCHAIN", "CLIMATE / ENERGY", "COMMERCE", "CONSUMER", "ENTERPRISE", "FINTECH", "GOVTECH", "HEALTHCARE"; H2 "Built by operators. Proven with founders."; FAQ "Frequently asked questions." (8 questions; only "We lead seed and Series A rounds." recorded).
- Portfolio: H1 "Our portfolio. Investing in the future."; "Recent investments." six cards (sixth name not recorded); filters; list "Ledgerwell", "Adra", "Allotly", "AllEars", "Amberly Studio", "Anyway", "Arena Hall", "Avanti AI", "AvatarKit", "AxleWorks", "Ablewell Health", "Groundline", "Bentobox".
- Team: H1 "Our team. Who you'll work with at Metrik Craft."; filters "All 32", "Partner 11", "Investor 10", "Operator 18", "Mission Control 03"; 13 names recorded incl. "Abby Weller" / "EVENTS COORDINATOR", "Zane Nolan" / "DATA & TECHNOLOGY DIRECTOR".
- Insights, Careers (six roles, fraud note), Privacy Policy and Terms ("Last updated: April 2024.") show headings plus honest notes.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| V1 | Press logo marquee (duplicated) | load | verified, speed not recorded |
| V2 | Team photo strip (tripled) | load | verified |
| V3 | Portfolio carousel | prev/next | verified |
| V4 | Testimonial carousel | prev/next | verified |
| V5 | Section reveal | scroll | verified, timing not recorded |
| B1 | Support tabs switch panel | click | not tested |
| B2 | FAQ expand | click | not tested |
| B3 | Hover colour/background/opacity | hover | 300ms |
| X1 | Loader, cookie banner, autoplay video, load pop-up | — | absent |

## Responsive
Desktop observed only. Container max 2200px, padding 2.5em desktop / 1.25em mobile; breakpoints 991 / 767 / 479px; stack cards and footer columns to one column under 767px.

## What Does Not Exist
Loader, cookie banner, pricing, contact page, product page, prices, video playback, load pop-up.

## Build
One self-contained `index.html`, inline CSS/JS, CSS placeholders, marquee via CSS keyframes, carousels and tabs via small JS, reduced-motion support.

## Verify
- Nav order Approach, Portfolio, Team, Insights; no CTA in header.
- "Play Video" shows "Unable to play media."; no `<video>` and no external requests.
- Both copyright lines present; no price or currency text.
