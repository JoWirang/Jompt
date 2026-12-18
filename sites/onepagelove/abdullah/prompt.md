# Tomasz Novak Prime — Personal portfolio landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the one-page personal portfolio of Tomasz Novak Prime (tomasznovakprime.example), a creative designer, writer and founder: a spacious white page with pastel accents, filterable résumé cards, playful hero eyes and a black footer card.

## Rules
- Copy verbatim from this specification; do not complete truncated sentences.
- No hex codes or font names were published: use the described colours and generic sans-serif stacks; claim nothing more.
- Do not build a visible loader; the hero is present on first paint.
- Do not claim untested behaviour (emoji burst, eye-click surprise, card flip) beyond simple, harmless stand-ins.
- Replace all photos, logos and crests with CSS shapes or labelled placeholders.
- Add nothing beyond the listed sections.

---

# Replica Specification

## §1 Identity
Tomasz Novak Prime — tomasznovakprime.example. Creative designer, AI-assisted builder and content writer; founder of Brightforge Studio. English.
Palette (described): white page #FFFFFF, black text and pill buttons #111111, grey secondary #6B6B6B and surfaces #F2F2F2; pastel accents pale yellow #FFF4C7, lilac #E9DFFF, pale blue #DCEBFF, mint #DDF5E6, soft pink #FFE0EA, soft orange #FFE3CC. Footer card black with white text.
Type: one sans-serif; very large extra-bold tight hero heading; bold section headings; regular body; small uppercase labels and dates.

## §2 Header and fixed controls
Sticky header: logo "Tomasz Novak Prime." left; pill nav "Experience", "Projects", "Beyond Work", "Blog", "Resources"; search button and "Resume" button right. A black circular chat button stays fixed bottom-right.

## §3 Hero
Greeting "👋 Hello there". Heading "I'm Tomasz Novak Prime" (name underlined, hint "Click to summon emojis! ✨").
Auto-rotating tabs with taglines:
- "Creative Designer" — "I like turning ideas into things people love to see 👀"
- "AI-Assisted Builder" — "Bridging design and code to build things people love to use 💻"
- "Content Writer" — "Writing clear, purposeful messages that leave a mark ❤️"
Black pill button "Book a Free Meeting". Below it two very large cartoon eyes that follow the cursor, "z z Z" above, caption "Click me for surprises or move cursor around! 👀".

## §4 Career Experience
Heading "Career Experience", subtitle "Where I've worked and what I've built." Filters "All", "Design", "Writing", "Entrepreneurship". Paired role/company cards with "Flip to front" and "Visit Website"; button "View All Experience".
- "Founder & CEO" — Brightforge Studio — "Year: 2026 – Present" — "Co-founded with a close friend, focused on custom software, websites, UI/UX, and digital solutions."
- "Creative Designer" — Lumora Soft — "Oct 2024 - Oct 2026" — "Designing brand visuals, product assets, UI sections, and digital content for SAAS products while keeping communication clear and visually consistent."
- "Designer" — Corvid Health Software — "Sep 2023 - Sep 2024" — "Designed social media graphics, promotional materials, print assets, and product interfaces while collaborating with developers on clear digital experiences."
- "Freelance Graphic Designer" — Hillcrest Tea & LocalHub — "Remote" — "Year: 2021 – 2023"
- "Intern Graphic Designer" — TemplateWorks — "Year: 2020 – 2021"
- "Freelance Senior Content Writer" — CV Atelier — "Remote" — "Year: 2020 – 2021"

## §5 Behind the scenes and Academic Journey
"A little behind-the-scenes look👀 at the places, people, and moments that shaped my journey." — a wide horizontal photo strip (placeholders).
Heading "Academic Journey", subtitle "The foundation behind how I learn and think." Three rows: "Riverside Model School — SSC (Science) — Passing Year · 2021"; "Riverside Government College — HSC (Science) — Passing Year · 2023"; "Eastport University — B.Sc. in CSE — 2024 - Present".

## §6 Tools & Capabilities and Recent Projects
"Tools & Capabilities" — "A mix of tools I use to generate ideas, research, create, design, and build faster." Floating icon groups: "Research & Development", "Design & Inspiration", "Content & Craft", "Business & Communication" (generic icons, no product names).
"Recent Projects" — "A collection of ideas shaped into meaningful work." Horizontal project strip (placeholders) and link "View More on Portfolio".

## §7 How I Work and Ways to Work Together
"How I Work" — "A simple process from understanding to execution." Cards: "Think Beyond the Brief" / "Understand the real problem, the goal, and what really needs to be done."; "Make Ideas Clear" / "Turn complex ideas into simple, clear solutions that are easy to understand."; "Build & Improve" / "Shape the work, review the details, and improve it until everything feels right."
"Ways to Work Together" — "Different needs. One creative partner to bring them together." Cards: "Creative Design" "From $50/hr"; "Content & Strategy" "From $50/hr"; "Creative Direction" "From $80/hr"; each with "Contact me". Then "Accepted Payment Methods" (cards, bank transfer, online wallets).

## §8 Beyond the Work, Blog, closing band, footer
"Beyond the Work" — "The things I enjoy, value, and carry beyond my career." Blocks "National Scouts" (awards: "President's Scout · 2018", "National Service Award · 2021") and "Building a Blood Donor Community".
"Blog & Thoughts" — "Ideas, insights, and lessons worth sharing." One card "Community Design Camp 2026: My Experience, Sessions & Takeaways", "Read Article", "5 min read"; link "View All Articles".
Word band: "Staying Curious" • "Deep Research" • "Coffee" • "Flow State" • "Learning Every Day" • "Exploring AI" (static).
Footer black rounded card: "Good ideas. Bad ideas. All welcome." / "Send them all. We’ll shape it together." / "Let's Connect" / "Copy Email" / social links / "Made with curiosity, care & coffee." / "© 2026 Tomasz Novak Prime. All rights reserved."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero role tabs rotate automatically | time | verified |
| 2 | Cartoon eyes follow the cursor | pointer | verified |
| 3 | Photo strips drift horizontally | scroll | verified |
| 4 | Sticky header and fixed chat button | scroll | verified |
| 5 | Experience filter | click | not tested; stand-in show/hide |
| 6 | Closing word band | — | no movement seen; static |
Reduced motion: tabs stop rotating, strips static.

## Responsive
Not observed; stack card pairs and pricing cards to one column below 860px, keep strips scrollable, nav collapses to logo + Resume.

## What Does Not Exist
No visible loader, cookie banner, popup or newsletter. FAQ and contact form were not seen on screen and are not built.

## Build
One self-contained HTML file, inline CSS/JS, generic fonts, CSS/SVG imagery only.

## Verify
Compare section by section; log No. | Section | Reference | Replica | Fix | Priority.
