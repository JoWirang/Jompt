# Driftless Digital — SEO & AI Search SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, data-heavy marketing sites for SaaS platforms: big uppercase section labels, oversized statistics, lavender panels and a giant footer wordmark.

## Goal
Build a 1:1 replica of Driftless Digital ("A Northvale Company"), a fictional SEO and AI-search visibility platform. One `index.html` with hash views for Home, Pricing, About, Blog and the purple 404 page that the source serves for Contact and Careers. Home title: "Driftless Digital: Your Unfair Advantage for Growing Brand Visibility". English copy verbatim.

## Rules
- Copy text verbatim, including the odd spacing recorded from the page ("instead of$139monthly", "Increase inshare ofvoice", "Holdings.All rights reserved."). Truncated sentences stay truncated; do not complete them.
- Do not add pages, prices, statistics or testimonials that were not observed. The one testimonial shows its recorded start plus a panel "quote text not verified".
- Palette from the source stylesheet: ink `#181e15`, link blue `#006dca`, lavender/purple `#c190ff` and `#b072ff`, orange `#ff7f00`, grey `#d1d2d5`; pale mint header; white surfaces; dark panel for Enterprise. Radius mostly 6 px; buttons are pills.
- Type: a heavy grotesk for numbers and uppercase section labels, a neutral sans for body. Generic stacks only. H1 52 px → 56 px → 84 px across breakpoints, max-width 1145 px. Container max 1440 px.
- All imagery is CSS: purple/white hero panels with diagonal purple corner lines, arrow-up graphics on stat cards, dashboard mock-ups. No `<video>`, no images.
- Motion values from CSS: default transition 200 ms ease-in-out; stat-card highlight 420 ms ease-in-out; Solutions accordion grid-rows 300 ms ease-in-out; logo marquee 60 s linear infinite; hero placeholder cursor blink 1 s step-end; header colour change scroll-driven between 250 and 600 px.
- No loader, no cookie dialog, no pop-up, no chat widget, no newsletter modal. Carousels do not autoplay.
- Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Driftless Digital, "A Northvale Company". No postal address, email or phone anywhere.

## §2 Announcement bar + header
- Lavender bar, whole bar is a link: "TRY Driftless Digital FOR FREE" then "The unified SEO and AI search solution". It scrolls away.
- Sticky header, pale mint: flame-like mark + wordmark "Driftless Digital" with "A Northvale Company" below. Nav "Product" (dropdown), "Pricing", "Solutions" (dropdown), "Resources" (dropdown), "Enterprise ↗". Right: outline pill "Log In", black pill "Start for free". Dropdowns were not opened.

## §3 Hero
- H1 "Be found and chosen everywhere search happens"; text "The leading platform to grow and measure brand visibility— from search results to AI answers".
- Pill form: field "Enter your website", country picker "US", purple pill "Get insights" (not submitted).
- Visual: large purple panel left "Get found in search and AI answers." with an inner pale panel "Win every search"; white panel right "Ask AI. Get Driftless Digital data."; diagonal purple corner lines.

## §4 Get found / Ask AI
- "Get found in search and AI answers." — "Powered by trusted SEO and competitive data, Driftless Digital helps your brand show up where customers search" — link "Try for free".
- "Ask AI. Get Driftless Digital data." — "Bring your live SEO, market, and brand visibility data directly into the chat. Ask anything to get a" — link "Connect Driftless Digital MCP".

## §5 Logo strip (marquee)
"Shopwell", "Sportiva", "Staywise", "Hearth & Home", "Solenne", "ParcelJet", "Riverstore", "Allied Electric", "Nestaway", "Streamly", "Clipster", "Cloudcrate".

## §6 Enterprise (dark panel)
"Bigger scale. Bigger advantage." — "Driftless Digital for Enterprise means brand visibility dominance. Win more customers across markets and domai" — link "Book a demo"; large dashboard mock-up with small cards.

## §7 Solutions
"SOLUTIONS" / "GET SEEN. GET CITED. BE THE ANSWER." / link "Explore all features". Accordion: "Win your search market" (open: "See where you compete for customers searching on Findr and AI and get a plan to pull ahead." + "Try for free"), "Know what customers want", "Show up in every search", "Prove what's working".

## §8 Stats and facts
"STATS AND FACTS" / "THE DATA YOU NEED TO OUTRANK THE COMPETITION". Five cards with arrow-up graphics: "29B" Keywords "More keywords means more waystowin."; "43T" Backlinks "Build credibility with the largest database onthemarket."; "808M" Domain profiles "Your (secret) market insights superpower."; "142" Geo databases "You’re covered all around the world."; "317M+" LLM prompts "Monitor more prompts. Grow your visibility faster." Link "Learn more". The highlighted (dark) card moves with scroll, 43T then 808M.

## §9 AI Visibility Index
"AI VISIBILITY INDEX" — "Explore the strategies powering today's AI search leaders and get clear steps to build your own." — link "Explore the index". Table Brand / Mentions: findr.example 1.1M; orchard.example 700K; viewtube.example 551K; photogram.example 383K; riverstore.example 347K; windrose.example 328K; threadly.example 326K; valuemart.example 322K; clipster.example 300K; friendbook.example 253K.

## §10 Our customers
"OUR CUSTOMERS" / "HOW WE HELP MARKETERS WIN". Slide: "Driftless Digital for Enterprise has been a game-changer for our marketing teams. It’s helped us work more eff" — Jarrett Rhodes, CRO at Prospectly — "+373%" "Increase inshare ofvoice". Other names in the carousel: "Grinworks", "Lather", "Tunely", "Pixcraft", "CarFinder24", "Sitely". Controls "Previous slide" / "Next slide".

## §11 Resources
"RESOURCES (10)" / "STAY AHEAD OF WHAT’S NEXT", counter "1 / 10" … "10 / 10". Titles: "Driftless Digital Wins Global Industry Awards"; "Discover which brands lead AI visibility across 22 industries"; "Introducing Northvale Brand Visibility — Built for the Age of AI search"; "Driftless Digital Launches the AI Search Operating System"; "Driftless Digital Announces Partnership with Buildable"; "Northvale Completes Driftless Digital Acquisition"; "FAQ for Customers: Northvale Acquires Driftless Digital"; "Direct Access to Driftless Digital Data in ChatPilot"; "How We’re Driving LLM Visibility at Driftless Digital"; "Sharpen Your Digital Marketing Skills with Our Free Webinars". Tags: "News", "Product Update", "Playbook", "Blog", "Article", "Academy Course".

## §12 Closing CTA
"GET STARTED WITH Driftless Digital TODAY" — "Try Driftless Digital free for seven days. Cancel anytime." — "Start free trial".

## §13 Footer
Five columns. "Driftless Digital": Driftless Digital One, Features, Solutions, Pricing, Free Trial, Compare Driftless Digital, Success Stories, Stats and Facts, Affiliate Program, Data Products. "More tools": Driftless Digital MCP, Enterprise SEO, Enterprise AIO, Enterprise SI, Insights24, Fieldfour, App Center, Top Websites, Free Tools, Sensor. "Company": About Us, Driftless Digital Questions, News, Careers, Partners, Driftless Digital Select, Global Issues Index, Do not sell my personalinfo, Contact Us. "Support": Knowledge Base, Academy, Driftless Digital API. "Community": Driftless Digital Blog, Webinars, Ambassador Program, social links (linkedup, photogram, clipster, viewtube, friendbook, chirp), Northvale. Bottom: "© 2026 Driftless Digital Holdings.All rights reserved.", "Privacy Policy", "Terms of Service", "Cookies Settings", "English". Giant "Driftless Digital" wordmark on a striped pale-green-to-lavender gradient.

## §14 Pricing view
Title "SEO & AI Search Plans and Pricing | Driftless Digital". H1 "Plans & Pricing"; "Driftless Digital helps you build and measure brand visibility, everywhere search happens." / "Start with what you need. Add more as you grow." Selector "SEO + AI Search"; toggle "Monthly" / "Annually" "save up to 17%" (Annually on; Monthly not observed).
- "SEO" "$117.33/mo" "billed annually" "instead of$139monthly" (freelancers and small businesses); 5 websites, 500 keywords daily.
- "Starter" "SEO + AI Search" "$165.17/mo" "instead of$199monthly"; 5 websites, 500 keywords.
- "Pro+" "SEO + AI Search" "$248.17/mo" "instead of$299monthly"; 15 websites, 1,500 keywords.
- "Advanced" "SEO + AI Search" "Custom" "Talk to sales"; 40+ websites, 5,000+ keywords.
- Buttons "Try for free" and "or subscribe". "Free." "$0" "/mo" "For trying out the platform. No credit card required."
- Then "Compare Plans", "Improve your plan with add-ons" ("Additional Users" "Starting at$45/mo", "Lead Generation" "$90/mo", "Base Report" "$10/mo", "Pro Report" "$20/mo"), "Driftless Digital for Enterprise" ("Custom pricing available", "Request demo"), "HOW WE HELP MARKETERS WIN", "FREQUENTLY ASKED QUESTIONS" (first open: "Can I cancel my subscription anytime?", answer not recorded).

## §15 About view (no H1)
Title "About us". H2 "About Us" — "Driftless Digital powers brand visibility across search and AI-driven discovery." "WHO ARE WE?" — "Driftless Digital is the intelligence engine for ambitious marketers obsessed with winning." + truncated "From startups to global enterprises, we’re the unified platform behind modern brand visibility — bri". "OUR MISSION" — "To be the marketer’s unfair advantage." "Trusted by the world’s leading brands". "Driftless Digital EVOLUTION": "08" "Driftless Digital was founded. Single tool developed for private use."; "21" "Driftless Digital listed publicly on the stock exchange. Driftless Digital App Center launched, enabling third-party app integration."; "25" "Driftless Digital One launches, unifying traditional SEO and AI visibility into a single intelligence engine f"; "26" "Driftless Digital becomes a Northvale company." Stats: years of experience (not legible, annotated panel), "28M" "users have already tried Driftless Digital", "156" "countries served", "11" "offices worldwide". "BUILT FOR EVERY STAGE OF GROWTH" (For Enterprises / For Entrepreneurs and SMBs / For Agencies), "Careers" / "Media" with "Join Our Team" and "Contact Us".

## §16 Blog view
Title and H1 "Driftless Digital Blog | SEO, SEM, AI Search, & Content Strategy". Own header: announcement "Find new opportunities across AI search and SEO." / "Try free for 7 days"; second nav "Blog", "SEO", "Marketing", "News & Research", "Product"; "Login" / "Sign up"; search icon; "Try it for FREE for 7 days"; theme switcher (not clicked). Featured: "AI-influenced traffic: A new Driftless Digital metric to measure AI search performance" — "Traffic is the missing step between AI visibility and revenue. Now you can see it." — Lucas Harwell, "3 min read", "November 18, 2026". More: "AI summaries are taking over the map pack. Here’s what I found" (Nov 17, 2026); "What is topical authority in SEO? A forward-looking guide for 2027" (Nov 19, 2026); "The marketing funnel: what it is and how to build one" (Nov 26, 2026); "14 Content marketing tips to improve your brand visibility" (Nov 26, 2026); "10 tactics that actually work to get backlinks to your site in 2027" (Nov 25, 2026). Pagination "1 2 3 4 5 … 339", "Load more articles". Then "EDITORS' CHOICE", "SEO", "MARKETING", "NEWS & RESEARCH".

## §17 404 view (Contact, Careers)
Title "Page not found | Driftless Digital". Purple background, H1 "404", H2 "This page doesn't exist.", "The page you're looking for isn't here, but we'll help you find what you need.", buttons "Marketing Toolkits", "Features", "Pricing". "Useful Tools": AI Visibility, Keyword Research, On-page SEO, Competitor Analysis. "Helpful Articles": "How to Optimize for AI Search Results in 2025", "What Is Keyword Search Volume? (& How to Check It)", "How to Get Backlinks: 10 Realistic Methods", "How to Perform a Complete SEO Audit in 14 Steps", "10 Ways to Use AI for SEO to Streamline Your Work".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Highlighted stat card moves (43T, then 808M) | scroll | verified | colour 420 ms ease-in-out |
| 2 | Sticky header; announcement bar scrolls away; header colour change | scroll | verified | scroll-driven 250–600 px, linear |
| 3 | Solutions accordion, first item open | load / click | verified | grid-rows 300 ms ease-in-out |
| 4 | Logo strip marquee | load | from CSS | 60 s linear infinite |
| 5 | Hero form submit | click | not verified | placeholder cursor blink 1 s step-end |
| 6 | Product / Solutions / Resources dropdowns | click | not opened | no transition in CSS |
| 7 | Pricing Monthly toggle | click | not clicked | n/a |
| 8 | Blog theme switcher, pricing FAQ beyond the first | click | not verified | n/a |
| 9 | Carousel autoplay, loader, cookie dialog, pop-up | — | not on the site | — |

## Responsive
Only desktop (1919×998) observed. Breakpoints 768, 1024, 1280, 1366 px. Under 1024 px hero panels and stat cards stack; under 768 px the nav collapses and tables scroll horizontally.

## What Does Not Exist
Loader or spinner on load, cookie dialog, pop-ups, chat widget, newsletter modal, any address/email/phone, an H1 on About, real Contact or Careers pages (both 404).

## Build
One `index.html`, inline CSS and JS, hash routes `#/`, `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`. Forms do not submit. No external resources.

## Verify
- Five stat values and the ten-row index table match exactly.
- Pricing shows the four paid plans plus Free with the recorded figures and spacing.
- The highlighted stat card follows scroll; the Solutions accordion opens one item at a time.
- `#/contact` and `#/careers` render the same purple 404.
