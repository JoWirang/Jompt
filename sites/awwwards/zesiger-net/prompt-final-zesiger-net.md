# NightRun One — Swiss Web Studio Drivable-World SPA (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful single-page apps: a split start screen with a stylised miniature world, plus a clean full-width "browse mode" overlay with sections.

## Goal
Build a 1:1 replica of the NightRun One site (fictional, https://nightrunone.example): a one-person web development business in Switzerland whose site is a drivable 3D world. One `index.html`: a start screen and a browse-mode overlay with six sections (#home, #projects, #services, #about, #contact, #data-centre). English copy verbatim.

## Rules
- Copy text verbatim, including "Hello — this is nightrunone.example." and the arrow links "Next: … →".
- Colour and type in words only: white panels, dark navy headings, bright blue buttons and active-nav underline, grey body copy, grass green / river blue / road grey in the world, pale mint vertical tab; Data centre section inverted (very dark navy, white text). Bold tight geometric sans headings, regular sans body. Generic font stacks only.
- The 3D world is a stylised CSS/SVG map with labelled places, not WebGL. "Start driving" was never started: it only shows an honest note.
- No prices, no cookie dialog, no video, no carousel. The contact form is never submitted; FAQ answers were not read and are not invented.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
nightrunone.example (NightRun One), one-person web development business in Brookmatt, Switzerland. Single-page app; every path (/pricing, /about, /blog, /contact, /careers) loads the identical start screen. Observed on desktop 1919×998.

## §2 Start screen — left panel (about one third width)
Logo "nightrunone.example" top left; language switch "Deutsch / English" (English selected). Heading "Websites and web apps, made in Switzerland." Sub-copy "Drive through the world of nightrunone.example, from the projects to the data centre in the hill." Solid blue "Start driving" with a key chip "Enter"; white outline "Browse without driving". Loading row: thin progress bar with a small blue car icon: "Setting up the site…" 8% → "All set. Enjoy the drive!" 95% → 100%. Three instruction columns: "Drive — W A S D or arrow keys", "Follow the route — The arrow at the top shows the way", "Stop in the circle — Enter opens the place". Panel footer: "Legal notice", "Privacy", "Rendered live in your browser." Pale mint vertical tab on the right edge: "W. / Honors" (Awwwards Honorable Mention).

## §3 Start screen — world (right)
Green grass, grey roads and a roundabout, blue river/lake with a jetty, rail track on the right edge, trees, houses with solar panels, a car park and small cars; a blue car and a red car on the road. Five numbered place labels over round stop pads: "1 GALLERY Projects", "2 STUDIO Services", "3 HEADQUARTERS About nightrunone.example", "4 PAVILION Contact", "5 BUNKER Data centre".

## §4 Browse mode — nav and footer
Nav: logo, "Home, Projects, Services, About, Contact, Data centre" (current underlined blue), blue "Explore the 3D world", "× Close (Escape)". Footer: "© nightrunone.example · Brookmatt, Switzerland", language switch, "Legal notice / Privacy / Terms / Refunds". Each section ends with a large "Next: … →" link, "Copy link" and "See it in the 3D world".

## §5 #home
"Hello — this is nightrunone.example." Intro (summarised): a one-person web development business in Switzerland building fast, reliable websites and web apps that "don't just work — they tell a story". "What makes this site different" (the site is a world you can drive), then five building blocks: "1 Gallery — Projects", "2 Studio — Services", "3 Headquarters — About", "4 Pavilion — Contact", "5 Bunker — Data centre". Strip: "Awards: Honourable Mention — Awwwards, for this website." Closing line "All roads start at home."

## §6 #projects
"Projects" — "Three projects: two live, one in the archive." (1) "Roamview.example" — "Web app" — "Open any website, from anywhere." — loads any site through a proxy so it can be viewed from other locations; button "Visit Roamview.example". (2) "DomainWarden.example" — "Web app" — "Every domain's security, at a glance." — checks DNS, mail and security setup, gives a score and next steps; button "Visit DomainWarden.example". (3) "IPscope.example" — "Tool" — "Archived" — "Look up any IP address." — showed IP, location and provider, archived because browsers and VPNs made it less useful; button "Read the post-mortem".

## §7 #services
"Services" — "From the first idea to the final detail." Rows: "Websites with character"; "Web apps with substance"; "Support that thinks ahead" (monitoring, updates and fixes "before you notice something is wrong"). "How a project works": "1 Understand" (15-minute call), "2 Design", "3 Build" (tested on real devices), "4 Evolve" (launched, measured, improved).

## §8 #about
"About nightrunone.example" — "Swiss roots, a clear idea: quality before speed." Intro (summarised): one person in Brookmatt, Switzerland, who founded the business, builds websites and web apps, and also runs Roamview.example and DomainWarden.example. Headings without visible body: "The story", "Swiss roots", "Quality before speed". Portrait caption "Felix Brandt — Founder & developer", "nightrunone.example — Brookmatt, Switzerland". "Next: Contact".

## §9 #contact
"Contact" — "Every project starts with a conversation." "Write to us — or simply book a free call and tell us about your project." Form: "Name", "Email", "Tell us about your project", select "Budget" ("Select your budget"), "Send message"; note "No spam, no newsletter. We reply within one working day." Box "Prefer to talk?": "Book a free call" (30 minutes) and "hello@nightrunone.example". FAQ questions only: "How quickly do I get a reply?", "What does a project cost?", "Do you also handle hosting?", "I only need a small change — is that possible?", "Do you work with agencies?".

## §10 #data-centre (dark navy)
"The network behind nightrunone.example". "25 servers in eight data centres on three continents serve 400,000 customers a month, from every country in the world." Key figures: "25 Servers worldwide", "400,000 Customers a month", "8 Data centres", "Every country — Customers all over the world". Dotted world map: "Each dot is a data centre, each line a link between two of them." Locations: Europe — 5 data centres — Brookmatt, Frankfurt, Nuremberg, Gravelines, Helsinki; North America — 2 — Beauharnois, Salt Lake City; Asia — 1 — Singapore. "Down in the bunker, every data centre has its own block of server racks, with its code and city on the roof." "Next: Home".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Loader bar + car icon | Load | Bar fills 8% → 95% → 100%, car idles | car-idle 0.3s ease-in-out infinite alternate; title rise 0.9s cubic-bezier(.16,1,.3,1), 70ms stagger | Verified |
| 2 | World markers | Load | Place pads bob | post-bob 0.9s ease-in-out infinite | Verified |
| 3 | Browse section change | Nav / Next | Panel slides in | 0.45s cubic-bezier(.2,.9,.25,1) | Verified |
| 4 | Start driving | Click | Not started | — | Not verified |
| 5 | Hover | Hover | Tint / translate | 400ms, tint 160ms | Not verified |
| 6 | Video | — | None | — | Does not exist |

## Responsive
Split panel + world on desktop; under 768px the panel stacks above the world. Only desktop observed.

## What Does Not Exist
No prices, no separate pages, no cookie dialog, no video, no carousel, no verified driving mode, no FAQ answers, no German version in the replica.

## Build
One self-contained `index.html`, inline CSS and JS, CSS/SVG world, generic font stacks.

## Verify
Loader completes; "Browse without driving" opens the overlay on #home; nav and "Next" links cycle all six sections; "× Close (Escape)" and the Escape key return to the start screen.
