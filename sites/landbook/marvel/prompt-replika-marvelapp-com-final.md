# Sketchwell — Design Platform SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, white, product-led SaaS marketing sites with very large black headlines and a single bright sky-blue accent.

## Goal
Build a 1:1 replica of the Sketchwell homepage (a fictional design, prototyping and collaboration platform at https://sketchwell.example) plus its Pricing page as a second view in the same `index.html`. English copy verbatim.

## Rules
- Copy text verbatim. Truncated text is copied up to the cut and marked "[truncated]"; do not complete it.
- Image areas that rendered blank white during observation are built as labelled placeholders, not invented imagery.
- No prices were visible on the Pricing page: build the plan-card area as a labelled empty placeholder and quote no price.
- Colours (described): white page, black headlines, grey body text, bright sky-blue buttons and accent (measured about #1fb6ff, darker hover #009eeb), a short red underline in the hero, one full-width sky-blue band with white text, white footer. Dark ink about #0c1014 / #222d39, pale surface #f9fafb, lines #d5dce3.
- Type: one plain grotesque sans for everything (generic stack `-apple-system, "Segoe UI", Helvetica, Arial, sans-serif`); hero 60px bold, section heads 36–46px, body 15–19px.
- The header is not sticky. Do not build the cookie card.

---

# Replica Specification

## §1 Identity
Sketchwell, a design platform for digital products. Language: English. No login or age gate. Only desktop was observed.

## §2 Header
"Sketchwell" (blue wordmark) — "Features" — "Examples" — "Blog and more" — "Enterprise" — "Pricing" — "Sign in" — blue pill button "Sign up free" (40px tall, radius 20px). White background, black links.

## §3 Hero
Centred on white: H1 "Design, prototype and collaborate, all in one place." with a short red underline beneath it (the exact underlined word could not be read, so place the rule under the headline). Text "Sketchwell is the design platform for digital products. Helping teams to design better products faster." Button "Sign up free", note "No credit card required", then "Trusted by teams at" with a row of wordmarks: "vmstack", "Stayfinder", "BuzzFeast", "Deliverly", "K29", "Wunder & Tamsin", "TEK", "InSight". Below: a wide blank white product-image area (labelled placeholder).

## §4 Scale Design
Small blue label (unreadable, not built), H2 "Scale Design", text "The platform that grows with you. Design at scale, with no limits." Wide blank image areas at the sides (labelled placeholders).

## §5 Features (two columns, small black-and-white illustrations)
"Design in one place" — "Bring your team together to design a product they love."; "Prototype easily" — "Build interactive prototypes to test ideas and validate designs."; "Collaborate effectively" — "Work together in real-time to design, prototype and collaborate."; "Handoff seamlessly" — "Hand off designs to developers with specs, assets and code."; "User Testing" — "Test your designs with real users, in real time."; "Integrations" — "Connect Sketchwell to your favourite tools, with 100+ integrations."; link "Learn more".

## §6 Enterprise
"Enterprise" — "A plan to meet the needs of any enterprise, no matter the size." Three items: "Design Systems" — "Create, manage and scale design systems for your team."; "Security & Control" — "Control access, manage permissions and protect your data."; "Support & Success" — "Get the support you need, when you need it." Links "Enterprise plan", "Contact sales".

## §7 Blue band
Full-width sky blue, white text: "Thousands of teams use Sketchwell to make design their competitive edge." and quote "“Sketchwell is the easiest prototyping tool to use. It's a great way to get a feel for the product before you commit to it.”" White logos (unreadable, not built).

## §8 Footer
Columns: "Platform" — "Why Sketchwell", "Enterprise", "Bullpen - User research for teams", "Mobile Apps", "Pricing", "Developer API", "Sketchwell vs InSight", "Sketchwell vs Zeppit", "Sketchwell for Finance", "Sketchwell for Consultancies", "Sketchwell for Agencies". "Features" — "Design", "Wireframing", "Prototyping", "Handoff", "User Testing", "Collaboration", "Integrations". "Support" — "Help Center", "Terms of Service", "Privacy", "Status", "Security". "Resources" — "Design Glossary", "Consent Preferences". "Company" — "Blog", "About Us", "Jobs", "Contact Us", "Customer Stories", "Labs", "Careers". "Follow" — "Chirp", "Dribbly", "Facebuk", "Codehub", "ProNet".

## §9 Pricing view (click "Pricing")
H1 "Supercharge your design productivity", text "Sketchwell is perfect for individuals and teams of all sizes. Start for free." Empty plan-card placeholder. "Sketchwell for Education" — "Students and teachers receive 70% off yearly plans." — "Find out more"; "Sketchwell for Non-Profits" — "Registered non-profits receive 50% off yearly plans." — "Find out more"; "Thousands of teams use Sketchwell to make design [truncated]". The wordmark returns to the homepage.

## §8A Motion Table
| # | Trigger | Element | Motion | Status |
|---|---|---|---|---|
| 1 | Hover | "Pricing" nav link | Text colour black → sky blue, no movement | unverified (measured .15s linear) |
| 2 | Hover | "Sign up free" button | No visible change | unverified (measured 80ms linear) |

Verified: 0. A generic fade-in reveal (.2s ease-in-out) exists in the source CSS but was not observed; do not build it.

## Responsive
Only desktop was checked. Stack columns to one under 770px.

## What Does Not Exist
Cookie card (bottom-right, not built), loader, sticky header, newsletter pop-up, chat widget, visible prices, readable partner logos in the blue band.

## Build
One `index.html`, inline CSS and JS, two views toggled by JS (home and pricing), placeholders as labelled CSS boxes, no external requests.

## Verify
- All copy above is present verbatim; "[truncated]" line is not completed.
- No price appears on the Pricing view; hovering "Pricing" turns it blue.
- No `<video>`, no external fonts, images or scripts.
