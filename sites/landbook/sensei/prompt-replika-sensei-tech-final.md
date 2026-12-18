# VergeCloud Lab — Autonomous Retail Technology (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds calm, premium tech-company sites: warm beige canvas, near-black type, a pale-yellow pill CTA, a floating blurred header and large balanced headlines.

## Goal
Build a 1:1 replica of VergeCloud Lab, a fictional company whose computer-vision technology runs autonomous stores. One `index.html` with hash views for the ten observed pages: Home, Experiences, Clients, Partners, Company, Insights, Book a demo, Supermarkets, Pod and Careers, plus an honest "not verified" view for linked pages that were not opened. Home title: "VergeCloud Lab - Technology for Retail Experiences". English copy verbatim.

## Rules
- Copy text verbatim; keep capitals, punctuation and truncations. Do not add sections, pages, buttons, badges, marquees or pop-ups. Keep the interaction model (carousel stays carousel, toggle stays toggle, filter stays filter, accordion stays accordion).
- Palette from the source `:root`: black `#1d1d1d`, beige-10 `#f8f7f4` (canvas, hero H1 text), yellow `#f8fd8f` ("Let's talk"), green `#b3ffa8`, beige-20 `#ecebe4`, beige-30 `#dbd9cd`, beige-40 `#c4c0ad`, olive-40 `#373a35`, olive-10 `#a5a99f`, blue-40 `#708784`, grey-20 `#c8c8c8`.
- Type: one neo-grotesk display sans, medium–bold headings (never heavy), regular body, small capital eyebrows. Generic stacks only. Home H1 5.5rem, line-height 1, `text-wrap: balance`; 3rem under 991 px.
- Layout values: container max 85rem (1360 px); global padding 3.5rem desktop, 1.5rem mobile; radius 4 px (2 px common); buttons `#1a1a1a`, radius 6.25rem, padding .7rem 1.3rem .75rem. Header `position: fixed`, 50 px from the top, max-width calc(100% − 7rem), `backdrop-filter: blur(28px)`, translucent beige background.
- Transitions from CSS: general 0.2–0.3 s; flex-basis 0.6 s cubic-bezier(.645,.045,.355,1); opacity up to 0.75 s. Per-motion durations were not recorded.
- The hero video becomes a labelled CSS panel cycling through captioned frames (no `<video>`). All photos are labelled CSS placeholders. Forms submit nowhere.
- No loader, no marquee, no prices or Pricing link, no sign-in link.
- Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
VergeCloud Lab. Offices: Lisbon; Headquarters: Castelo Branco; São Paulo; Milan. Only money-like figure: "Raised 25M$" (Company stats).

## §2 Header (all pages)
Floating blurred bar: logo "VergeCloud Lab"; nav "Industries" ▾, "Formats" ▾, "Clients", "Partners", "Company" ▾, "Insights"; yellow pill "Let's talk" → Book a demo (black "Book a demo" on some subpages). Dropdowns open a full-screen overlay. Industries: Supermarkets, Workplaces, Mobility, Education, Hospitality, Leisure, Health and Wellness. Formats: Experiences, Store, Pod, Cabinet, Lane. Company: Company, Careers. On scroll the header shrinks to a compact bar: "S" mark, "Let's talk", hamburger.

## §3 Home
1. Hero: H1 "Retail intelligence your entire business can run on"; H2 "We believe the physical store can be as intelligent as online. VergeCloud Lab sees, understands and acts on what's happening on the shop floor, so you can run smarter stores, create delightful experiences and grow in a way that was impossible before." No hero CTA. Background video panel (first frame plain grey), frames: woman in blue from above, store entrance, hand holding a melon, coconut water carton, supermarket aisle, fridge cabinet, card tap on a payment terminal, airplane, large-format cinema, coffee cup, Lisbon bridge, "VergeCloud Lab" bag, "Smart Store" entrance.
2. Client logos: "CORVA", "Pintassilgo", "NEARCORNER", "NUVO", "GRUPO MERCATTO", "continua", "Malteria", "galvex".
3. "The best version of retail is intelligent" — overlapping store images and a wireframe space, sticky/parallax on scroll.
4. Stats: "100,000+ products", "10,000+ hours saved".
5. Toggle "Retailers" / "Shoppers". Retailers cards: "Master operational efficiency" — "Run a labor-light operation with real-time shelf inventory visibility, enabling proactive replenishment and eliminating theft."; "Know your store like never before" — "Leverage in-store insights to optimise management and monetise performance metrics externally."; "Grow beyond your limits" — "Open for longer, with or without staff, and wherever works best to unlock new revenue opportunities." Shoppers content not recorded (honest placeholder).
6. "What the future has in store" / "A VergeCloud Lab experience for every industry" / "Whether you run a single store or an entire network…" — list Supermarkets, Workplaces, Mobility, Education, Hospitality, Leisure, Health and Wellness.
7. "An ecosystem of solutions" — carousel "1 / 4": STORE, POD, CABINET, LANE; "Previous slide" / "Next slide".
8. "Commercial spaces come in many formats. Our technology adapts to all of them." + "View all solutions".
9. "Stories that justify the hype": "Parapharmacy Store", "Leisure Pod & Cab", "Supermarket Store", "Mobility Cab & Pod".
10. "The team behind the tech" — "Every day, we step into our Dojo. A place where our tech is put to the test by our people, who will never settle for less than a seamless experience."
11. Footer CTA "Become Autonomous" — "No queues, no scanning. Less friction, more efficiency. We'd tell you to get in line, but we don't have one." — "Book a demo".

## §4 Footer (all pages)
"Industries" (seven), "Company" (Experiences, About us, Clients, Careers), "Social Media" (Linkedup, Viewtube, Chirp), "Offices" (Lisbon, Headquarters: Castelo Branco, São Paulo, Milan), "Technical Partners" (Meridian Pay, Halden Compute and six unnamed partner logos). Bottom: "VergeCloud Lab ©2026 All rights reserved", "Privacy policy", "Terms & Conditions", "Funding", "Shaped by Vaga".

## §5 Cookie banner (all pages, bottom right, white box, no heading)
"By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information." Buttons "Accept" (yellow), "Reject" (black), "Preferences"; each closes the banner.

## §6 Experiences
H1 "Seamless, smart solutions for every shopping journey"; Retailers/Shoppers toggle; H3s "Adaptable to your needs", "Efficient and scalable", "Reliable"; animated counters "11", "617", "175", "minutes", "we've given back to shoppers" (exact labels not recorded); H2 "Solutions based on experience"; CTA "Let's work together to build an experience that fits your business."

## §7 Clients
H1 "Leading the field"; H2 "Some of the world's most innovative and customer-centric businesses work with VergeCloud Lab to improve customer journeys and streamline operational efficiency."; filter "All", "Supermarkets", "Workplaces", "Mobility"; cards "Parapharmacy Store", "Leisure Pod & Cab", "Supermarket Store", "Cab & Pod", "Galvex HQ Pod & Cab".

## §8 Partners
H1 "We're looking for partners to help us scale our Retail AI solutions worldwide"; truncated H2 "Unlocking AI for Retail: We deliver autonomous or hybrid retail solutions that enable a unified plat…"; buttons "Apply to become a partner" (×2), "Apply now"; quote carousel 1/4–4/4 (quotes not recorded); accordion "Next-gen Retail AI Advantage", "Recurring revenue", "Enterprise-ready scale", "Open ecosystem integrations"; "How it works": "Apply & qualify", "Define joint go-to-market", "Enable your teams", "Deploy & scale"; "Apply to become a VergeCloud Lab Partner" / "Tell us about your company, and how you'd like to build on top of VergeCloud Lab technology" + embedded "Web Forms" area (fields not recorded).

## §9 Company
Black hero with a circular "open lightbox" button (not opened); H1 "They say big things start small."; H2 "They don't. They start silly. Yup, that's us."; stats "Percentage of PHDs 10%", "Employees 70+", "Offices 4", "Geographies 5", "Active Points of Sale +100", "Raised 25M$"; "The Dreamers and Doers" with filter All/Readers/Athletes/Creators/Foodies/Gamers, e.g. "Tomás Rocha" CEO & Co-founder, "Rui Antunes" CTO & Co-founder, "Carla Moreira" People & Culture, "Inês Duarte" Product Designer; awards 2025–2026, e.g. "Global Retail Honours 2026 — Retail Technology Initiative of the Year", "2025 Global Economic Summit — Technology Pioneer"; investors carousel 1/4.

## §10 Insights
H1 "Insights"; featured (21 Oct 2026, News) "Taking retail AI beyond the checkout: a new Mercatto Go in Curitiba" with "Read more" / "Open Insight"; articles "VergeCloud Lab Wins Gold at the Retail Innovation Award 2026", "Vincent Pallard on the Real Test of Autonomous Retail"; filter (labelled "Email Form") "All", "News", "Events", "Articles"; "Load more".

## §11 Book a demo
H1 "Seeing is believing"; H2 "Try our technology and sit down with us to discover what autonomous retail could mean for your business."; form "Let's talk": "Full Name *", "Business Email *", "Company name *", "What are you looking for? (If possible, describe your project scope) *", "Submit"; notes "Required fields are marked with *", "Never share sensitive information (credit card numbers, social security numbers, passwords) through this form.", "This site is protected by a bot check and its provider's Privacy Policy and Terms of Service apply.", "We're ⚡ by Dealflow"; offices "Lisbon" / "Castelo Branco".

## §12 Supermarkets
H1 rotating last words: "Retail without scanning" / "Retail without lines" (both observed); H2 "A seamless, smart, and serene experience for everyone"; shopper steps 01–05 (titles not recorded); retailer benefits (not recorded); "Don't spot the technology? Neither will your shoppers."; hardware "monofocal cameras", "computational servers", "shelf weight sensors", "proprietary AI software", "Game-changing basket tracking".

## §13 Pod
H1 "Pod"; H2 "24/7 microstores available anytime, anywhere"; five slides incl. "Expand with fewer expenses", "100% autonomous", "Deploy days after delivery"; "An all-terrain solution" carousel 1/4: "In the office", "On campus", "At the service station", "In the hotel lobby"; animated vector illustration "Shopping should always be this simple"; "Every Pod tells a story"; "There's a perfect Pod for you"; "Don't wait, there's more" (Cabinet / Lane / Store).

## §14 Careers
H1 "We're on a journey to reinvent retail. Are you in?"; values "Humility", "Ownership", "Growth Mindset", "High Standards"; benefits carousel 1/6: "Sense of community", "Team gatherings", "Extra days off" — "5 additional days off each year beyond your 22 statutory leave"; also "Flex benefits package", "Hybrid working model", "Health insurance"; "Hiring Process" 8 steps (01 "Application review", 06 "The offer"; others not recorded); "Job Openings": "Spontaneous Application" / "Open application".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero background frames change (first frame grey) | load | verified | not recorded |
| 2 | Header shrinks to compact bar | scroll | verified | not recorded |
| 3 | Overlapping sticky/parallax section | scroll | verified | not recorded |
| 4 | Home solutions carousel 1/4 | click | verified | not recorded |
| 5 | Partners quotes, Careers benefits, Pod carousels | click | verified | not recorded |
| 6 | Experiences animated counters | in view | verified | not recorded |
| 7 | Rotating word in Supermarkets H1 | auto loop | verified | not recorded |
| 8 | Pod vector animation | load | verified | not recorded |
| 9 | Retailers/Shoppers toggle; Clients, Insights, team filters; Partners accordion | click | verified | not recorded |
| 10 | Full-screen header dropdown overlay | click | verified | not recorded |
| 11 | Cookie banner bottom right | load | verified | not recorded |
| 12 | Hover effects, Company lightbox, "Load more", form submit | — | not observed | — |
| 13 | Loader, marquee | — | not on the site | — |

## Responsive
Desktop only observed. Breakpoints 991, 767, 479 px and ≥1920 px. Columns stack on narrow screens; the header collapses to the compact bar with a hamburger.

## What Does Not Exist
Loader, hero CTA button, prices or Pricing page, marquee, video controls, sign-in link, pop-ups other than the header overlay and the unopened lightbox, a text field on the Insights filter.

## Build
One `index.html`, inline CSS and JS, hash routes `#/`, `#/experiences`, `#/clients`, `#/partners`, `#/company`, `#/insights`, `#/book-a-demo`, `#/supermarkets`, `#/pod`, `#/careers`, and `#/not-observed` for every page that was not opened. No external resources.

## Verify
- The home hero has no button; "Let's talk" sits only in the header.
- All carousels show their "n / total" counter and step with Previous/Next.
- Filters and the Retailers/Shoppers toggle change the visible items.
- The Supermarkets H1 alternates between "scanning" and "lines".
- The cookie banner appears bottom right and closes on any of its three buttons.
