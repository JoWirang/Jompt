# Verdant Market — Travel & Hospitality Consultancy (1:1 Replica Prompt)

## Role
Rebuild Verdant Market's travel and hospitality consultancy site as a faithful, self-contained reference from the supplied observation. Do not redesign it or invent unobserved content.

## Goal
Create the homepage and the observed About view as a single-file website. Preserve the exact recorded page copy except for fictionalized brands, clients, and people. Use the existing layout, warm beige ground, mint header, dark hero, serif display type, and green footer.

## Rules
- Use this specification only; do not browse or copy source assets.
- Keep the selected final-reload hero state (`Travel agency`) static because no within-load timing was observed.
- No external assets, fonts, requests, media, checkout, sign-in, or cookie banner.
- Replace source third-party brands and personal names with fictional stand-ins; do not reintroduce them in Markdown or HTML.
- Preserve unknown content as unknown; no new business facts, links, or details.

---

# Replica Specification

## §1 Identity
Brand: Verdant Market, a boutique travel and hospitality transformation consultancy. English. Homepage plus About view. Colors are descriptive estimates: mint header, black hero, ivory hero card, warm beige page, green footer, dark text. Use generic serif and sans-serif stacks.

## §2 Header
Sticky rounded mint header with wordmark `Verdant Market`, links `Services`, `About`, `Projects`, `AgentForce`, `Blog`, and `Get in touch`. Only About changes the view. Other links remain visually present but have no invented destinations.

## §3 Hero
Black full-width area. Intro text: `Get the most out of your travel and hospitality business with tailored solutions and specialized consulting that give measurable results.` Centered ivory card with `Upgrade your`, `Travel agency`, `to first class.` and green button `Get in Touch`. Chips: `Eco lodge`, `Hotel business`, `Travel agency`, `Resort chain`, `Tour operator`. The hero state shown in the final reload is `Travel agency`; no carousel timing was recorded.

## §4 Introduction
Warm beige ground. Preserve: `One way ticket to travel + hosting success`; `Upgrade your business to first class with Verdant Market.`; `Verdant Market`; `Book a free consultation.`; `verdantmarket.example`; `Verdant Market is a boutique transformation consultancy specializing in Meridian CRM solutions and consulting for the travel and hospitality industry. With a global presence and a focus on measurable results, we partner with clients to upgrade their businesses to first class.`

## §5 Partner marks
Lead-in: `Proud to partner with these brands that trust`. Fictional partner wordmarks: `HARBOR HOUSE 1937`, `Boket 78`, `PINECREST GOLF`, `HARBOR POINT`.

## §6 Services
Labels `Services` and `Explore our services`. Heading `Guiding the Expedition of Your Business Evolution`. Copy: `Having a trusted partner during times of transformation is invaluable. That's why you need someone who understands what lies ahead, knows the best routes, and has already traveled the road you're about to take.` and `In our case, the business world is an expansive landscape, our expertise is the compass that guides the way, and every completed project is a milestone that reflects our commitment to helping you reach your destination.` Two service rows carry outlined numbers `03` and `04`, with headings `Steering Through Uncharted Terrain` and `Customer Experience & Operations`.

## §7 About and articles
Homepage About name and role: `Casey Rowan`, `Senior Brand Strategist`.

Article one: `Verdant Market joins Northstar Travel!` Body: `Verdant Market is now part of Northstar Travel. Our Harbor City team will lead Northstar Travel's regional centre of excellence, combining deep Meridian CRM and travel industry expertise with AI to build better tools for travel companies on a single platform.` Link text: `Read more`.

Article two label: `Innovation Trends November 3, 2026`; heading `business innovation begins here.`; link `Get in Touch`; line `No Turbulence, only transformation`.

## §8 Footer
Green field, large dark `Verdant Market®` wordmark. Tagline `Your first class ticket to / Travel + Hospitality success`; line `Your journey to business innovation begins here.` Navigation: `Home`, `Services`, `All Blogs`, `Contact`, `About`, `Privacy Policy`, `Instagram`, `Twitter/X`, `LinkedIn`, `Facebook`. Bottom copy: `2025 © Verdant Market`, `All Rights Reserved`.

## §9 About view
Use the recorded copy: `With a focus on trust, innovation, and lasting impact, we bridge the gap between technology and meaningful business growth.`; `We transform Travel + Hospitality / Through digital innovation`; `Closing the distance between (travel & hospitality) and [technology]`; `Technology`, `Our Expertise`, `Travel`; `Every challenge in our industry can feel like a risky journey, especially without a solid foundation to rely on. Much like setting off on an expedition, the landscape of technology is ever-changing, requiring you to stay focused and perform at your best to reach your destination.`; `Without a doubt, the AI revolution is the next great adventure that calls, yet few understand the tremendous effort it takes to go on this endeavour. To reach new milestones, you need a trusted guide —someone who charts the path ahead, shares the load, and ensures you stay on course every step of the way.` A large red block and substantial blank white area are observed. Label the red-block image/video area as an unavailable stand-in; do not add playback.

## §10 Motion and interactions
- Header stays sticky and nav About opens the About view; its back control returns home.
- About, Projects, AgentForce, Blog, CTA, and article links have no observed destination; do not invent pages or behavior.
- Hero's travel-type and chip positions varied between page loads, but duration was not observed; keep the final observed state static.
- Reduced motion should disable nonessential transitions.

## Responsive
Only desktop was observed. Keep a clean stacked fallback at narrow widths; do not present it as verified source behavior.

## What Does Not Exist
No login, form, checkout, cookie banner, external media, or pricing was observed. Do not add them.

## Build
Maintain one self-contained `index.html`, inline CSS and JavaScript, generic system fonts, and no external resource requests. Keep the observed page hierarchy and its warm color treatment.

## Verify
Check home/About switching, sticky header, all displayed copy, narrow-width overflow, and reduced motion. Search every Markdown and HTML file for source clients, agency names, real people, and non-example contacts before finalizing.
