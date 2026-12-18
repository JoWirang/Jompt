# Type & Grid Nine — Enterprise Web Platform Agency (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds agency company-profile sites with exact fidelity: verbatim copy, alternating dark and white sections, and honest truncated strings.

## Goal
Build a 1:1 replica of Type & Grid Nine (typegridnine.example), a fictional enterprise agency for the open-source OpenPress publishing platform, as one `index.html` with two views: the home page and `#/work`. Home tab title "Enterprise OpenPress Agency | Type & Grid Nine"; Work tab title "Our work – Type & Grid Nine". Observed live on desktop, 26 Nov 2026 (reloaded twice); CSS checked by terminal on 27 Nov 2026.

## Rules
- Copy text verbatim. Do not finish truncated strings: service descriptions 02 and 04, testimonial 2 and the Work card excerpts were cut off in the live view and stay cut off.
- Add nothing: no prices, extra sections, forms, cookie banner or popups.
- Keep the interaction model: sticky header, testimonial carousel driven by "Previous testimonial" / "Next testimonial" arrow buttons, case-study and blog cards as links, Work filter with only "All" selected.
- Two views with working navigation ("Work" in the nav opens the Work view).
- Photos become labelled CSS panels that describe the original composition.
- Fonts: the source uses a grotesk sans and a geometric sans; use generic sans stacks. Do not make headings heavier than bold.
- The source CSS has 10 `prefers-reduced-motion` rules; support reduced motion.

---

# Replica Specification

## §1 Identity
- Brand "Type & Grid Nine". Platform name "OpenPress".
- Colours (measured tokens): black #000000, white #ffffff, near-black #1e1f26, grey #565656, light grey #f0f0f0, bright blue #0757fe / #0a7aff, teal #1ea0c3, mint #02e49b. Hero and CTA backgrounds near-black with white text; red and pink/magenta accents in the photography.
- Type: large bold sans headings, smaller regular sans body.
- Radius: 5px most common; pill buttons (100px / 9999px); 8px cards. Breakpoints 600, 782, 960px.

## §2 Top banner
Dark strip with pale text: "Accelerate is our new programme to fast-track your OpenPress transformation".

## §3 Header (sticky, dark)
Logo "Type & Grid Nine"; nav "Services", "Work", "About", "Blog", "Careers"; button "Get in touch".

## §4 Hero
Near-black background. H1 "Enterprise OpenPress, done right." Body: "Type & Grid Nine is a world-leading enterprise OpenPress agency. We build large-scale websites, applications and digital platforms for clients around the world." Buttons "Explore our work" (white, dark text) and "Book a discovery call" (white outline). Photo panel right: a laughing woman with curly hair in a red-and-white check shirt on a red background, a small white box, a large red letterform and a small white speech-bubble / cursor shape.

## §5 Logo row (13)
OpenPress Cloud, Searchly, Daily Ledger Group, National Broadcaster, Civic Web Design System, Government Digital Office, The Ledger, The Beacon, The Metro Post, Volt Energy, TechPulse, Corvia Services, University of Eastbridge.

## §6 Services
Eyebrow "Services we offer", heading "Our services":
- "01 / Enterprise OpenPress Engineering" — "We deliver fast, secure and scalable platforms, themes, plugins and integrations, custom-built for enterprise requirements."
- "02 / Digital Strategy & Consultancy" — description truncated in the live view (not recorded).
- "03 / AI Implementation & Integration" — "We deliver tailored AI solutions that help your teams work smarter, optimise processes and keep you ahead of the market."
- "04 / Design & User Experience" — description truncated in the live view (not recorded).
- "05 / OpenPress Support & Maintenance" — "We provide 24/7, comprehensive enterprise support, site monitoring and proactive maintenance."
- "06 / OpenPress Hosting & Infrastructure" — "We manage dedicated, scalable and reliable hosting for high-traffic sites, so you can focus on your mission."
Link "Find out more about our services".

## §7 Accelerate (dark)
Eyebrow "Accelerate", heading "Accelerate: OpenPress transformation, fast-tracked." Text "Accelerate brings enterprise OpenPress strategy, engineering, design and hosting together in a focused 3-month, fixed-scope programme." Bullets "Your enterprise site, built and delivered in 3 months", "A fixed fee, no surprise costs", "Your new site handed over and ready to grow". Button "Discover Accelerate". Image panel: a person with raised arms in an oversized grey hoodie costume on a bright pink/magenta background.

## §8 Testimonials (carousel)
Eyebrow "Testimonials", heading "Trusted by leading brands".
1. "The Type & Grid Nine team took the time to understand what we were trying to achieve and quickly turned that into a tangible vision, and I mean quickly - faster than any agency I've worked with." — "Colin Hart, Head of Digital Products & Platforms, Daily Ledger Group"
2. "Type & Grid Nine were a great partner, and extremely good at what they do." (truncated) — "Lena Gray, Director, Global Product Engineering, Nimbus Software"
3. "Type & Grid Nine have been fantastic throughout our time together, always looking to offer the best solution for the business." — "Ronan Kell, Head of Production, Skyline Media"
Round white controls "Previous testimonial" / "Next testimonial". Logos below: "nbc-broadcast.example", "The Ledger", "TEN", "The Beacon", "Daily Ledger Group", "Civic Web Design System", "Government Digital Office", "TechPulse", "University of Eastbridge", "Corvia Services".

## §9 Case studies
Eyebrow "Case studies", heading "Featured case studies". Cards (tag — title): "National Broadcaster" — "How the National Broadcaster's content migration led to a best-in-class digital experience"; "Daily Ledger Group" — "How we turned The Ledger and The Sunday Ledger into a single digital newsroom"; "Government" — "Transforming the national government portal: Enhancing accessibility and editorial efficiency"; "Education" — "Transforming online education for Kingsbridge College"; "Nimbus Software" — "Driving global reach for the Nimbus News platform"; "Publishing" — "Building a digital newsroom for the Metro Post". Lead paragraph: "Migrating one of the world's largest content catalogues to a brand new publishing system. By rebuilding its content workflows with OpenPress, we equipped the National Broadcaster's global teams to create content faster, more consistently and with greater creativity." Button "Explore all our work".

## §10 Insights
Eyebrow "Insights", heading "Latest insights": "AI in OpenPress: how AI is changing the enterprise landscape"; "The enterprise guide to adopting AI: 6 steps to a successful AI integration" — "AI adoption doesn't need to be complicated: 6 steps to make it practical."; "We just released our 2025 AI Report - and these are the 5 things enterprise leaders need to know"; "Why enterprise OpenPress is the right choice for global publishing". Button "Explore the blog".

## §11 Why partner with us?
"OpenPress Cloud Gold Partner" / "OpenPress Core Contributors" / "Proudly open-source, since 2010" / "A global team of 75+ experts" / "A team of partners, not vendors" / "We build on the platform that powers 43% of the web".

## §12 CTA and footer (dark)
"Ready to build a better future for your business?" / "Let's talk"; buttons "Book a discovery call", "Send an email". Columns: Services (the six service names); Company ("About us", "Case studies", "Insights", "Careers", "Contact us"); Offices ("United Kingdom — 1st Floor, 1 Example Square, London, AB1 2CD", "United States — 200 Example Avenue, Suite 200, Charlotte, NC 00000", "Australia — 10-12 Example Street, Melbourne VIC 0000"); Follow us ("LinkedIn", "Instagram", "X", "Bluesky", "YouTube"). Bottom bar "© 2025 Type & Grid Nine", "Privacy Policy", "Terms & Conditions", "Type & Grid Nine with OpenPress".

## §13 Work view
Eyebrow "Work", H1 "Our work.", intro "Real results. Real impact. Take a look at our latest projects with some of the world's most ambitious teams." Filters: "All" (selected), "Education", "Government", "Media & Publishing", "News", "Non-profit", "Professional Services", "Technology", "Travel & Hospitality", "VIP", "OpenPress". Cards: "Kingsbridge College — Education" ("Transforming online education for Kingsbridge College"), "Nimbus News — Technology" ("Driving global reach for the Nimbus News platform"), "Metro Post — Media & Publishing" ("Building a digital newsroom for the Metro Post"), "The Ledger & Sunday Ledger — Media & Publishing", "Nimbus Software — Technology", "Civic Web Design System — Government" (last three without excerpts).

## §8A Motion Table
| # | Movement | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Testimonial carousel changes quote | Click Previous/Next | Verified | not recorded |
| 2 | Banner and hero appear on load | Load | Verified | not recorded (theme fade keyframes default 1s ease-out exist in CSS but are not mapped) |
| 3 | Sticky header on scroll | Scroll | Not observed | not recorded |
| 4 | Card hover/click | Hover | Not observed | CSS hover transitions .2s ease |

## Responsive
Only desktop (1919 × 998) observed. Stack columns under 782px and collapse the nav (replica choice).

## What Does Not Exist
Prices, filled forms, sign-in, checkout, cookie banner, popups.

## Build
One `index.html`, inline CSS/JS, two hash views, working carousel arrows, labelled photo panels, generic sans stacks, no external requests or URLs, `prefers-reduced-motion` respected.

## Verify
All strings verbatim with truncations kept; 13 logos then 10 logos; carousel cycles three quotes; Work view shows 11 filters and 6 cards; no http URLs.
