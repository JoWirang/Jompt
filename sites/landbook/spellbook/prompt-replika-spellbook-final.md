# BriefcaseOps Craft — Contract AI Suite (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the BriefcaseOps Craft legal-AI homepage and its Pricing page exactly as observed.

## Goal
One self-contained index.html with two views (Home, Pricing). Text comes ONLY from the observation report, verbatim; truncated text stays truncated and missing text is never invented.

## Rules
- Copy verbatim; mark nothing as complete that was cut ("Contracts are pulled in automatically from email and team chat…", "Legal teams shouldn't have to change how they work to use AI…").
- No prices, tiers with amounts or currency codes exist — never invent them.
- Videos become thumbnail placeholders with a Play button; no `<video>` tag; pressing Play shows an honest note that playback was not verified.
- Forms are shown but never submit to a fake success; submit shows a note that post-submit behaviour was not verified.
- "Solutions" and "Resources" dropdowns were not opened: render them as plain buttons.
- Other inner pages (ACM, Review, About, Blog, Contact, Stories, Security) are linked as "#" — not built here.

---

# Replica Specification

## §1 Identity
- BriefcaseOps Craft — https://briefcaseopscraft.example. Legal contract-AI SaaS. English.
- Observed live, desktop only. No loader, no cookie banner.

## §2 Colours and Type
- White page, near-black headings; bright blue primary buttons; dark navy blocks for security and forms.
- Measured (terminal only): brand blue #029cff, green #016a3a, purple #7834b5, red #f94d1e, yellow #f5b505, black #0e1315, dark #05111b, accents #34a4ff, #c854ff.

## §3 Header
- Logo "BriefcaseOps Craft"; "Product" (dropdown), "Solutions", "Resources", "Customers", "Security", "Login", "Book a Demo".
- Product menu: Features — "Review — Redline contracts and catch risks", "Associate — Multi-document workflows", "Draft — Draft from scratch or saved libraries", "Compare — Compare contracts to industry standards", "Ask — Quick answers to complex questions", "Playbooks — Encode your legal standards"; Products — "Autonomous Contract Management — Powering contracts end-to-end"; Platform — "Integrations — Works with your existing systems"; promo "Introducing ACM — The first AI system that powers contracts end-to-end. Get early access."

## §4 Hero
- "The complete contract AI suite" / "Automate reviews, streamline negotiations, and keep every deal on track 24/7." / "Book a Demo"
- Carousel of 4 slides with "Show slide 1 of 4" … "Show slide 4 of 4"; slide 4: "Reduces time spent on repetitive contract drafting."; slides 1–3 text not recorded (labelled as such).
- "Trusted by 5,000+ legal teams"

## §5 Trust strip
- "Trusted by 5,000+ in-house teams and law firms." / "4.7" / "Read Customer Stories" (logo names not recorded)

## §6 ACM accordion
- "The first AI system that powers contracts end-to-end"; items "Intake" (open: "Contracts are pulled in automatically from email and team chat…"), "Draft", "Review", "Playbooks", "Repository"; "Learn about ACM"

## §7 Video carousel
- "Designed for in-house teams and law firms"; 1/4–4/4: Arcwell Engineering, Boxwell, Marlow Cooke, Westbrook; each "Watch Video"; "Previous slide" / "Next slide"

## §8 Integrations and stats
- "Works with your existing tools" / "Legal teams shouldn't have to change how they work to use AI…"
- "75% Time saved on contract work" / "2x Throughput without adding headcount"
- "See how AI is reshaping deals in 2026" / "Download State of Contracts Report→"

## §9 Security
- "Enterprise-grade security and privacy." / "Zero data retention means our LLM providers never learn from, train on, or store your data." / "SOC 2 Type II" "HIPAA" "GDPR" "EU AI Act" / "Learn about Security→"

## §10 Newsletter
- "The Redline" / "Get the latest legal AI news and tactics straight to your inbox." / "Subscribe for free" (fields "Work email*", "Company")

## §11 Testimonials (1/5–5/5)
- "Powering legal teams worldwide": Alma Brooks (Arcwell Engineering), Cora Breck (Panorama Electric), Cass Stone (Boxwell), Tova Zimmer, Arun Vaidya (Nearline Foundation, "30% lift in my efficiency"); quotes otherwise not recorded.

## §12 Solutions carousel (1/6–6/6)
- "Find solutions that fit your organization": "Manufacturing", "Financial Services", "Healthcare", "Technology", "Energy", "Retail & Consumer Goods"; each "View page".

## §13 Final form
- "Join over 5,000 legal teams using BriefcaseOps Craft" / "Get started for free" / "Need to discuss your use case?" / "Contact us."
- "Name*", "Business Email*", "Are you a legal professional?*" (options "Select one...", "Yes, transactional law at a firm", "Yes, in-house legal", "Yes, litigation", "No, I work with legal tech", "No, but I'd love to try BriefcaseOps Craft"), "Company", "Book a Demo", "*Required"

## §14 Footer
- "The Redline Newsletter" — "The morning paper for lawyers who love AI", "Read the latest edition" "here."
- Product: ACM, Review, Draft, Compare, Ask, Playbooks, Associate, Integrations · Solutions: In-House Legal, Law Firms, Energy, Financial Services, Healthcare, Manufacturing, Retail & Consumer Goods, Technology · Resources: Blog, Newsletter, Customer Stories, Learning Hub, Clause Library, Briefs, ROI Calculator, Pricing · Company: About Us, Careers, Press, Security, Contact Us, Info for AI agents · Community: Become a Partner, Academic Partnerships · Support: Help Centre, BriefcaseOps Craft Academy
- Social: "X / Chirper", "Workline"; "Terms of Service", "Privacy Policy", "Refund Policy", "Vulnerability Disclosure"; "© 2026 BriefcaseOps Craft"

## §15 Chat notification
- Bottom-right launcher with badge "1" and a dismissable bubble: "Hello. Do you have any questions about our pricing? Please enter your email below so we can assist." / "- BriefcaseOps Craft" / "BriefcaseOps Craft • Just now"; "Dismiss notification". Seen on inner pages; on the homepage only the launcher was confirmed.

## §16 Second View — Pricing
- "BriefcaseOps Craft Pricing" / "Flexible pricing for teams of all sizes"
- "Law Firms": "Boost profitability with our AIsuite…", "BriefcaseOps Craft Suite (Word Add-In &Associate)", "Group Training Sessions", "Online Customer Support", "Dedicated Support for Teams over 10", "Start Free Trial"
- "In-House Teams": "Free up your time…", "Playbook Build Service", "Book a Demo"
- Highlights "Associate", "Playbooks"; "Secure and private", "SOC2 Type II Compliant", "Custom pricing for modern legal teams"
- FAQ (answers not recorded): "Does BriefcaseOps Craft offer a free trial?", "Is BriefcaseOps Craft's pricing based on the number of users?", "Do you offer any discounts or special pricing for law schools and students?", "Is BriefcaseOps Craft secure?"
- Card: "How Panorama Electric saved three weeks building a formal RFP process with BriefcaseOps Craft Associate"

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Time | Hero carousel | Auto-rotates between slides | VERIFIED | interval not recorded |
| 2 | Click | "Show slide n of 4" | Selects slide | VERIFIED | not recorded |
| 3 | Click | Video carousel prev/next | Changes item and n/4 marker | VERIFIED | not recorded |
| 4 | Click | Testimonial carousel prev/next | Changes item and n/5 marker | VERIFIED | not recorded |
| 5 | Click | Solutions carousel prev/next | Changes card and n/6 marker | VERIFIED | not recorded |
| 6 | Click/hover | "Product" menu | Dropdown opens | VERIFIED | not recorded |
| 7 | Click | "Intake" accordion | Panel expands | VERIFIED | not recorded |
| 8 | Load | Chat bubble | Appears bottom-right with badge "1" | VERIFIED | not recorded |
| 9 | Time | Chat timestamp | "Just now" → "1m" → "2m" | VERIFIED | not recorded |
| 10 | Time | Other carousels | Auto-rotation | NOT OBSERVED | not recorded |

Durations are not recorded anywhere; the build uses instant state changes and a 5s hero interval stand-in, disabled under prefers-reduced-motion.

## Responsive
- Desktop only observed; build collapses to one column on narrow screens.

## What Does Not Exist
- No loader, no cookie banner, no marquee, no autoplay video, no numeric prices or currency.
- Solutions/Resources dropdown contents and inner pages are not built.

## Build
- Single index.html, inline CSS/JS, generic sans stack, Home/Pricing views, working carousels, accordion, dismissable chat bubble, honest notes on Play and submit.

## Verify
- All quoted strings present; no external requests; no `<video>`.
