# Julian Weber East — Design & Development Agency Site (1:1 Replica Prompt)

## Role
You are a Senior UI/UX designer and front-end developer. Rebuild the site below exactly 1:1 — appearance, text, numbers, colours, layout, components, animations and behaviour — without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of Julian Weber East (julianwebereast.example), a fictional full-service design and development agency: homepage plus work, about, blog, contact, careers and 404 pages. Observed on desktop (1919×998) on 26 November 2026. Hex values are partly visual estimates, partly from the stylesheet (see §1).

## Rules
- Copy text verbatim; do not fix typos, change numbers, prices or dates, or change capitalisation.
- Add nothing: no extra section, page, text, button, form, cookie pop-up, newsletter, badge, marquee or decoration.
- Do not change the interaction model or page architecture (multi-page stays multi-page).
- No `<video>` element and no embedded player: the showreel is a labelled panel inside a "Video" modal.
- Uncertain details are not invented; they are listed under What Does Not Exist / notes.
- Fonts: a variable grotesque sans for everything (bold display, regular body, medium labels). Generic stacks only.

---

# Replica Specification

## §1 Identity
- Name: Julian Weber East. Tab title "Julian Weber East - Design & Development Agency".
- Description: "Julian Weber East is the full-service innovation crew that builds your brand, product, and website right the first time."
- Colours (stylesheet): mustard yellow #ffe900, black #0d0d0c, greys #f7f7f5 / #e6e6e0 / #d5d5cd, error #c5331f, success #4ea154. White page background; black panels for Services and the final CTA.
- Yellow underline on the words "people-first", "smile", "open" and "Blog".
- Container max 1280px, padding 16px mobile / 24px md. H1 32px mobile / 58px desktop. Most common radius 20px, then 30px; pills for "Let's Chat" and "Services".

## §2 Header (all pages)
- Logo "Julian Weber East" (left); menu "Work", "Services" (dropdown), "Solutions" (dropdown), "About"; yellow pill "Let's Chat".
- The dropdowns did not open when clicked or hovered; their contents are not recorded. "Services" gets a grey background on hover.

## §3 Hero
- H1 "From idea to launch, we've got you covered."
- Subtext "Julian Weber East is the full-service innovation crew that builds your brand, product, and website right the first time."
- Buttons: yellow "▶ Play reel" and white pill "Services".
- Right: collage of six labelled project panels — Lumen Outdoor, Sorrel Summer Camp, Tavira, Carrousel Labs, Omniglyph, Marvel Kinetics.
- "Play reel" opens a modal titled "Video" (dimmed backdrop, "Close" button). The reel had no speech; duration and title not visible.

## §4 Client logo marquee
- Scrolling, duplicated for the loop: Lumen Outdoor, Carrousel Labs, Tavira, Chatterbox, Meridia Health, Sorrel, Marvel Kinetics, Eventlift, Stepline One, Omniglyph, Zinnia, Draftwise, Metaform, Searchly, Streamly, Tunewave, Aerwell, Maker Southward. Speed not recorded.

## §5 Work grid
- Heading "Our work". Cards: "Lumen Outdoor" — Design, Branding; "Carrousel Labs" — Product Design, Engineering; "Stepline One" — Product Design, Engineering; "Sorrel Summer Camp" — Branding, Web Design; "Tavira" — Product Design, Engineering; "Omniglyph" — Product Design, Animation; "Marvel Kinetics" — Product Design, Engineering; "Zinnia" — Product Design, Engineering. Button "View all projects".

## §6 Services (black panel)
- Heading "We create people-first digital experiences..." ("people-first" underlined yellow).
- Accordion of 9, each with "Learn more": Product Design (expanded: "Transform ideas into tangible solutions. We collaborate with your team to design user-friendly, functional, and visually stunning products that meet business objectives and enhance user experiences."); Engineering — "Julian Weber East's experienced engineers bring your ideas to life..."; AI Transformation — "We leverage cutting-edge AI technologies to..."; Strategy — "We help you define and achieve your goals with..."; Branding — "We craft memorable brand identities that resonate..."; Web Design — "We design and build beautiful, user-friendly websites..."; Illustration — "Our talented illustrators create custom artwork..."; Animation — "We bring your ideas to life with dynamic animations..."; QA — "Our dedicated QA team ensures your products meet...". Only the opening sentences were recorded.
- The Product Design panel shows a client-app screenshot with "$52,896.64", "$2,958.20", "$262.54", "$142.62", "$10k" — label them as example figures inside a client-app screenshot, NOT agency prices.

## §7 How we work
- "01 Listen & Learn" — "We start by diving deep into your business, market, and audience to uncover what makes you tick."
- "02 Design & Build" — "We transform insights into tangible designs and experiences that bring your vision to life."
- "03 Launch & Grow" — "We test, refine, and launch your project, then support you as it grows and evolves."
- Button "Let's start a project".

## §8 How you can work with us
- "How you can work with us" / "Which model fits you best?"
- "Dedicated Team" — "A dedicated team of experts focused solely on your project, delivering consistent progress and results."
- "Project-Based" — "Perfect for one-off projects with a clear scope and timeline. We deliver a polished product on time and on budget."
- "Staff Augmentation" — "Augment your in-house team with our skilled designers and developers, seamlessly integrating into your workflow."
- Button "Get in touch".

## §9 Testimonials (anchor #testimonials, static grid)
- Mara Robbins, Lumen Outdoor — "They worked hard to understand our brand and delivered a website that exceeded our expectations. Their professionalism and expertise made the entire process smooth and enjoyable."
- Diego Del Monte, Meridia Health — "From day one, Julian Weber East understood our vision and brought it to life with exceptional creativity and precision."
- Jules, Chatterbox — "The Julian Weber East team is an absolute pleasure to work with. They quickly understood our goals, took ownership of the process, and delivered a clean, professional site on schedule. Communication was great throughout, and we highly recommend them."

## §10 Final CTA, greeting marquee, footer
- Black panel: "Let's make something great together." with a large yellow signature/hand; "Let's Chat"; hello@julianwebereast.example.
- Greeting marquee (large grey): "Julian Weber East. Hiya. Howdy. Bonjour. Hola." repeated twice.
- Footer columns: "Our services" (the 9 services); "Our work" (Lumen Outdoor, Carrousel Labs, Stepline One, Sorrel Summer Camp, "All work"); "About us" (Blog, Testimonials, Careers); "Contact" ("Hire us"). Social: Shotboard, Photogram, Chirp, ProNet, FaceSpace. Badge "Shotboard Top Product Design Company" / "Shotboard SELECT". Bottom: "© Copyright 2026 Julian Weber East" · "Terms" · "Privacy Policy" · "Cookie Policy". No email or phone in the footer.

## §11 About page
- Title "About Us | Julian Weber East". Heading "It starts with a handshake and ends with a smile."
- Intro "We're a creative partner to startups and Fortune-scale enterprises alike—focused on design, development, and doing great work together."
- "Our mission": "At Julian Weber East, our mission is clear: harness the transformative power of design to drive positive change. We are committed to creating digital experiences that push the boundaries of creativity to deliver, beautiful brands, websites, and products."
- "Our core values": Believe; Humbly confident; Servant's heart; Collaboration; Creative excellence; Quality (paragraphs not recorded verbatim).
- CTA "Want to be a part of projects like this?" / "We love working with good people. Together, we can turn your next project into a reality." / "Let's Chat".

## §12 Blog page
- Title "Blog | Julian Weber East". Heading "From the Blog".
- Featured: "Making the Humans Behind the Work More Visible" — PROCESS — "Director's Cut shows what gets lost between the first conversation and the finished case study: the people, decisions and breakthroughs that shaped the work." — Jonah Eckert, "5 min read".
- Filters: ALL, AI, ANNOUNCEMENTS, BRAND, EDUCATION, PROCESS, PRODUCT, TEAM.
- Articles: "Why We Built Eventlift" (PRODUCT — "After 15 years running Maker Southward, we knew event platforms better than most..."); "Brand + Product in One Partner: When an Integrated Team Wins" (BRAND); "Great Work Isn't Enough" (TEAM); "Huggin' Necks, Breakin' Bread, and Building Something New — Maker Southward 2026 Recap" (TEAM); "You're Not Designing, You're Solving Problems" (EDUCATION); "Clarity Creates Calm: Why Clients Ask Fewer Questions When the Process is Visible" (EDUCATION); "Powered by AI, Made by Humans: How to Adopt AI Without Losing What Makes Your Business Work" (AI).

## §13 Contact page
- Title "Contact | Julian Weber East". Heading "Our hotline is open." Intro "Your company is ready for big moves and we are here for it. Fill out the form to get the conversation started."
- Form: First Name * ("Jane"), Last Name * ("Smith"), Email * ("hello@julianwebereast.example"), Company Name ("Acme Inc."), "Tell us about your project *" ("Describe your project, goals, and any relevant details..."), Budget * pills ("$20k & under", "$20k - $50k", "$50k - $100k", "$100k - $250k", "$250k & up"), Timeline * ("Select a timeline": "ASAP / Within weeks", "1–3 months", "3–6 months", "6+ months", "I'm not sure"), "How did you hear about us?" ("Select an option": "A friend referred me", "I know someone at Julian Weber East", "Web search", "Social Media", "ProNet", "Shotboard", "I found you online", "Other"), "Submit".
- Side cards: "Have more questions?" — "Schedule a free consultation"; "Want to join the Julian Weber East team?" — "All Positions".

## §14 Careers and 404
- Careers (separate jobs board, "Jobs at Julian Weber East"): heading "Julian Weber East! Nice to meet you!"; one job "Product Manager" — "Full-time", "US", "Remote", "Posted September 3, 2026", "View job". No salary. Detail: 2–4 years of experience; "You've taken a product, or a major feature, from 0 to 1"; issue trackers; AI tooling. Benefits: unlimited paid time off; "4 day client work weeks"; 1 week paid holiday rest at year end; health insurance; "401k Plan & matching"; paid parental/adoption/caregiver leave; education & conference budget. "Workday must overlap by at least 5 hours with Denver, CO, USA"; "Must be a resident of United States". Buttons "Subscribe", "View jobs", "Apply now" ("Loading form..."). Footer "Powered by Hirewell — Hirewell is the leading hiring platform and applicant tracking system for growing businesses."
- 404: title "Page Not Found | Julian Weber East"; H1 "404"; H2 "This page doesn't exist"; "The page you're looking for may have been moved or no longer exists. Head back home to find what you need."; "Go Home". /pricing returns this 404.

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Client logo marquee (horizontal loop) | not recorded | not recorded | verified |
| 2 | Footer greeting marquee | not recorded | not recorded | verified |
| 3 | Hero H1 and collage fade/slide in on load | not recorded (JS-driven) | not recorded | verified |
| 4 | Sections reveal on scroll | not recorded | not recorded | verified |
| 5 | Showreel plays in the "Video" modal after click | not recorded | not recorded | verified |
| 6 | Nav "Services" hover (grey background) | 150ms default | not recorded | verified |
| 7 | Contact dropdowns open with options | not recorded | not recorded | verified |
| 8 | Header "Services" dropdown | did not open | not recorded | not verified |
| 9 | Header "Solutions" dropdown | did not open | not recorded | not verified |
| 10 | Services accordion | 200ms | ease-out | not verified |
| 11 | Blog filter pills | not tested | not recorded | not verified |
| 12 | Contact form submit feedback | not tested | not recorded | not verified |
| 13 | Budget pill selected state | not tested | not recorded | not verified |
| 14 | Loader, cookie banner, video element, counters, auto carousel, custom cursor | none observed | — | does not exist |

## Responsive
Only desktop was observed. Stylesheet breakpoints 640 / 768 / 1024 / 1536px; grids 1 column on mobile, 2–4 columns from md. Mobile layout otherwise not verified.

## What Does Not Exist
No pricing page (/pricing is the 404), no service prices, no loader, no cookie or newsletter pop-up, no video element in the DOM, no animated counters, no auto-rotating carousel, no sign-in page, no email or phone in the footer, no salary on careers.

## Build
One self-contained `index.html` (inline CSS and JS, no external requests); sub-pages may be shown as in-page views. Project images as labelled gradient panels. Respect prefers-reduced-motion (stop marquees and reveals).

## Verify
Section order matches §2–§10; all copy and figures match; the client-app figures are labelled as examples; no network request; no `<video>`.
