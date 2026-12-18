# Northstack West — SaaS Design Tool Multi-page Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds polished multi-page marketing sites for native desktop software: clean white pages, big left-aligned display headings, product screenshots, pricing tables and dense link-group footers.

## Goal
Build a 1:1 replica of Northstack West (https://northstackwest.example), a fictional native Mac design tool. One `index.html` with hash views for the homepage, Pricing, About Us, Blog, Contact Customer Support, Careers, Design, Collaboration, Prototyping, Developer Handoff, AI, All Features and the 404 page (used for /about and /contact). English copy verbatim.

## Rules
- Copy text verbatim; long paragraphs that the source only summarised stay summarised, never invented.
- Prices use "$" only, never an ISO code. "$80,399" in the "Flexible foundations" illustration is a mock-up value labelled as such.
- Reproduce the pricing anomaly: in the Monthly view, Professional and Enterprise stay "billed yearly" and the comparison table keeps yearly prices.
- Colours (visual estimates): white #FFFFFF background, text #111111, secondary grey #6B7280, panels #F5F5F7, lines #E5E5E5, yellow/orange accent #F7B500, dark buttons #1A1A1A. Generic font stacks only (measured faces such as "SansVariable" and "SerifDisplay R" are reference only).
- No loader, no cookie banner, no `<video>`; photos and the prototype embed are labelled placeholder panels.
- Links to pages that were never opened are labelled "#" links.

---

# Replica Specification

## §1 IDENTITY

- **Site name:** Northstack West
- **URL:** https://northstackwest.example
- **Homepage title:** "Northstack West · Design, prototype, collaborate and handoff"
- **SITE TYPE:** Company profile / landing page + multi-page site — SaaS design tool (native Mac app for design, prototyping, collaboration, and handoff)
- **Observation date:** 26 Nov 2026
- **Content nature:** mostly static; no live prices, stock, or dynamic feeds were observed. Language: English. Dark/light mode: not recorded.
- **Prices:** write "$" only, with no ISO code — no currency code is stated on the site. NEVER write "USD" in any build file. "$80,399" in the "Flexible foundations" illustration is a mock-up value, not a price — label it as a mock-up.

## §2 SITEMAP

The site has MANY PAGES.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://northstackwest.example | logo / home |
| Pricing | https://northstackwest.example | header "Pricing", footer "Pricing" |
| About Us | https://northstackwest.example | footer "About Us" |
| Blog | https://northstackwest.example | footer "Blog" |
| Contact Customer Support | https://northstackwest.example | footer "Contact Us" |
| Careers | https://northstackwest.example | footer "Careers" |
| Design | https://northstackwest.example | footer "Design" |
| Collaboration | https://northstackwest.example | footer "Collaboration" |
| Prototyping | https://northstackwest.example | footer "Prototyping" |
| Developer Handoff | https://northstackwest.example | footer "Developer Handoff" |
| AI | https://northstackwest.example | footer "AI" |
| All Features | https://northstackwest.example | footer "All Features" |
| 404 (Page not found) | used for /about and /contact | direct URL (not a redirect) |

- **URL ANOMALY:** https://northstackwest.example returns the site's 404 page ("Page not found · Northstack West") — it does NOT redirect to /about-us/. https://northstackwest.example returns the same 404 template — it does NOT redirect to /support/contact/. /blog and /careers loaded directly with no observed redirect.
- **Pages to replicate:** index (homepage), pricing, about-us, blog, contact (at /support/contact/), careers, design, collaborate, prototype, handoff, ai, features, not-found.
- **Pages not opened / not verified:** Changelog, Roadmap, Design Resources, Plugins & Integrations, Framewise to Northstack West, Free for Education, Help Center, Documentation, Request a Feature, Community Chatcord, Developer Platform, Service Status, Manage License, Partners, Security, Privacy Policy, Terms & Policies, View & Mirror on iOS, Beta, changelog pages, roadmap, help-centre, documentation, and individual community pages, blog articles beyond page 1, blog pages 2–32. Those pages are only recorded by name/URL from the footer; their content is not recorded. In the replica, links to unopened pages become labelled "#" links or honest placeholder pages (see §8 COMPONENTS).
- **Pages behind login / paywall:** "Sign In", "Get started", download, "Start your 30-day free trial", "Let's talk" — anything behind them is not recorded; in the replica they are "#" links / labelled buttons.

## §3 COLOR PALETTE

Hex values are visual estimates.

| Color | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | main background of all pages |
| Black / main text | #111111 | main text, headings |
| Grey secondary text | #6B7280 | secondary text, labels, meta |
| Light grey (panels) | #F5F5F7 | panels, cards, alternating section backgrounds |
| Grey lines | #E5E5E5 | dividers, card/panel borders |
| Northstack West yellow / orange (accent) | #F7B500 | Northstack West brand accent (visual estimate) |
| Black (dark buttons) | #1A1A1A | dark buttons |

- Overall theme: white/light, black text, Northstack West's signature yellow accent.
- The exact accent color is not recorded — visual estimate from the display.

## §4 TYPOGRAPHY

- Display font: grotesque sans-serif, medium–bold weight (observed), large headings left-aligned.
- Body font: sans-serif, regular weight, medium relative size.
- Mono/label font: not recorded.
- Alignment: headings and body text generally left-aligned; closing CTA centered (not recorded exactly — build as observed).
- Do not guess font weights — record what was observed; exact weights are not recorded.

## §5 GENERAL LAYOUT

- Container with a maximum width (not recorded exactly); side padding; generous spacing between sections.
- Corner radius: small–medium on cards and buttons (not recorded exactly).
- Thin dividers between some sections.
- Single-row header; multi-column footer with link groups.

## §6 SECTION ORDER PER PAGE

### 6.1 Homepage (index.html)
1. Announcement bar: "New in Northstack West: Component variants, sections, and more." + "Learn more"
2. Header/nav: "Product", "Explore", "Pricing", "Support", "Sign In", "Get started"
3. Hero: H1 "An old-school design tool with new-school ideas"; buttons "Get started" and "How can I check the app?"; hero visual is a Mac app screenshot with a rotating "New in Northstack West" card
4. Northstack West MCP Server / AI — "Meet the Northstack West MCP Server", "AI is included. No fees. No tokens. No tiers.", "Try it now"
5. "Design in macOS, not your browser" — "See how it works"
6. "Flexible foundations" — "Try it now" (illustration shows "$80,399" as a mock-up value, not a price)
7. "Make it your own" — "Explore features"
8. "A place for everyone" (collaboration) — "See how it works"
9. "Handoff, for free" — "See how it works"
10. "Why people pick Northstack West" — testimonial carousel ("Scroll left" / "Scroll right" controls)
11. "Designed to be safe and secure"
12. "Get feedback on every version"
13. "Learn from experts and fellow designers" — blog cards, "See all posts"
14. "Northstack West on iPhone and iPad" — "View & Mirror on iOS", "Learn more"
15. "What people say about us" — logo strip + quotes
16. Closing CTA: "Join millions of people who use Northstack West" — "Get started", "Download Northstack West for Mac", "Mac only"
17. Footer (see §7.1)

### 6.2 Pricing (pricing.html)
1. Header/nav (same as homepage)
2. H1 "Pricing for individuals, teams & agencies"; subtext "Start your 30-day free trial and design like a human."
3. Toggle "Yearly" / "Monthly" (Yearly selected on load)
4. Plan cards: Standard, Professional, Enterprise, Private Cloud
5. "Compare all features" table
6. "Northstack West is free for education — Apply now", "Need to buy Northstack West via third party? — View our partners directory"
7. FAQ (including "Why is there no free plan?" — opened live)
8. Price disclaimer
9. Footer

### 6.3 About Us (about-us.html)
1. Header/nav
2. H1 "What makes us different"
3. Seven numbered statements (1)–(7)
4. Press section: "Need images or press info? — Get in touch with hello@northstackwest.example", media-kit selector (Complete / Logo and guidelines / Icons / Screenshots) and "Download"
5. Footer

### 6.4 Blog (blog.html)
1. Header/nav
2. H1 "Blog"; "Thoughts, features and news from the Northstack West team."
3. Categories: All, Learn Design, Inside Northstack West, Latest Features, #MadeWithNorthstack; "Search blog" button; "RSS feed" link
4. List of 10 articles on page 1
5. Pagination "1, 2, 3, 4, 5 … 32, Next"
6. "Changelog" section
7. Footer

### 6.5 Contact (support/contact/index.html)
1. Header/nav
2. H1 "Contact Customer Support"; support heading "We're here to help"
3. Contact form (see §7.5)
4. "Sign in to get priority support — Sign In"; "or you can email us at hello@northstackwest.example"
5. Footer

### 6.6 Careers (careers.html)
1. Header/nav
2. H1 "Careers"
3. "The best ideas can come from anywhere."
4. Benefits (8 items)
5. Hiring process (4 steps)
6. Open positions: one listing "Open application — Any team — Full time — European Union / United States"
7. Footer

### 6.7 Design (design.html)
1. Header/nav
2. H1 "An old-school design tool with new-school ideas"
3. "Made for Mac", "Variable Font Options" (Weight 400, Slant 9), "Flexible foundations", "Make it your own", "Designed to be safe and secure"
4. Footer

### 6.8 Collaboration (collaborate.html)
1. Header/nav
2. H1 "One place to design, share, and collaborate"
3. "A place for everyone", "Get feedback on every version", "A home for everything"
4. Footer

### 6.9 Prototyping (prototype.html)
1. Header/nav
2. H1 "Build great prototypes. Share them anywhere"
3. Embedded prototype iframe ("Try an embedded Northstack West prototype") — labelled panel in the replica, not played
4. Footer

### 6.10 Developer Handoff (handoff.html)
1. Header/nav
2. H1 "Work with developers for free in any browser"
3. "Inspect anything", "Developer Handoff", "Share your work for free"
4. Footer

### 6.11 AI (ai.html)
1. Header/nav
2. H1 "Your designs with your AI"
3. "Work with your favorite AI apps and agents", "Free and unlimited", "No tokens. No tiers. No extra cost.", "Your designs stay yours", "Try it now", "Docs" / "Learn more"
4. Footer

### 6.12 All Features (features.html)
1. Header/nav
2. H1 "All. The. Features."
3. Grouped list: Apps; "Design with ease" (Shapes, Text, Color, Style, Images); "Boost your workflow" (Layout, Advanced editing, Design systems & components); "Stop, collaborate and listen" (Prototype, Collaborate, Export); "Make it yours" (Customize, Extend); "Take designs further" (Web app, iPhone & iPad, Plugins, Northstack West MCP Server)
4. Footer

### 6.13 404 (not-found.html)
1. Header/nav
2. H1 "This page doesn't exist."; "You can check out your options below… or just play with this font's options."
3. Buttons "Home" / "Get Support"
4. "Variable Font Options" (Weight/Slant values differ per load — see §12)
5. Footer

## §7 PER SECTION

### 7.1 Footer (all pages)
- Newsletter: "Never miss an update" ("Get all the latest news, blog posts and product updates from Northstack West, delivered directly to your inbox"), Email field, "Sign up" (disabled), checkbox "I agree to receive marketing emails from Northstack West" (not filled in).
- Product link group: Changelog, Design, Collaboration, Prototyping, Developer Handoff, AI, All Features, View & Mirror on iOS, Beta.
- Explore link group: Pricing, Roadmap, Blog, Design Resources, Plugins & Integrations, Framewise to Northstack West, Free for Education.
- Support link group: Help Center, Documentation, Request a Feature, Community Chatcord, Developer Platform, Service Status, Manage License, Contact Us.
- Company link group: About Us, Careers, Partners, Security, Privacy Policy, Terms & Policies.
- Social links: X, Skyfeed, Photogram, VidTube, Tootnet, Chatcord.
- Copyright (verbatim): "© 2026 Northstack West B.V."
- No postal address or phone number is shown in the footer.

### 7.2 Homepage — text details
- Announcement bar (verbatim): "New in Northstack West: Component variants, sections, and more." + "Learn more".
- Hero H1 (verbatim): "An old-school design tool with new-school ideas".
- Hero subtext (summary): Northstack West is described as a fast native Mac app for designing, prototyping, collaborating, and handoff, free from browser tabs and "vibe coding".
- Hero buttons: "Get started" and "How can I check the app?".
- Hero visual: Mac app screenshot with a rotating "New in Northstack West" card (cards observed included "Dr. Jenna Wuest", then a component-variants grid).
- AI section: "Meet the Northstack West MCP Server", "AI is included. No fees. No tokens. No tiers.", "Try it now".
- "Flexible foundations" — the illustration shows "$80,399" as a mock-up value, NOT a price (label it as a mock-up in the replica).
- "Why people pick Northstack West" testimonials: quotes attributed e.g. "Lachlan Kerr", "Ben Crofton", "Cynthia Savard"; controls "Scroll left" / "Scroll right" (not clicked).
- "What people say about us": logo strip (Bullseye Mart, Tick Heure, Meridian Motors, Facemark, Lenmark, Hatch & Hatch Wellness, Portner, then Motomax, H&K Apparel, Harbor City Nines, Logicraft, Ambrose & Finch, Royce-Rolland, Cathay Sky) plus quotes from "Jon Maeder", "Kris Doe", "Chris Coyle", "Pieter Ommen", "Chris Messner", "Tara Huntley", "Khai Vinter".
- Closing CTA (verbatim): "Join millions of people who use Northstack West" — "Get started", "Download Northstack West for Mac", "Mac only".
- Original photos are replaced by labelled placeholder panels in the replica.

### 7.3 Pricing — price details (write "$" only, no ISO code)
- Page title: "Pricing for individuals, teams & agencies · Northstack West".
- H1: "Pricing for individuals, teams & agencies"; subtext: "Start your 30-day free trial and design like a human."
- Toggle (verbatim): "Yearly" / "Monthly" (Yearly selected on load).
- Yearly (billed yearly):
  - Standard — "$12 Monthly / per Editor", "billed yearly", "Start your 30-day free trial"
  - Professional — "$24 Monthly / per Editor", "billed yearly", "Start your 30-day free trial"
  - Enterprise — "$44 Monthly / per Editor", "billed yearly", "Let's talk"
  - Private Cloud — "Contact for pricing", "Let's talk" (no amount)
- Monthly view (after switching the toggle):
  - Standard — "$14 Monthly / per Editor"
  - Professional — "$24 Monthly / per Editor", still labelled "billed yearly"
  - Enterprise — "$44 Monthly / per Editor", still labelled "billed yearly"
  - The "Compare all features" table still shows "$12", "$24", "$44", "billed yearly" in this view.
  - ANOMALY: in the Monthly view, Professional and Enterprise remain labelled "billed yearly" and the comparison table still shows the yearly prices — reproduce as observed.
- Plan summaries:
  - Standard: macOS app, design & prototype, Components, Libraries, AI assistant, Projects, Guest Accounts, Viewers, Comments.
  - Professional adds: Shared Libraries, Workspace Templates, Multi-project collections, Version history (2 years), SSO/SAML, SCIM, Custom roles & permissions, Multiple Editors, View-only Editors, Viewers, Guest Editors.
  - Enterprise adds: Multi-workspaces, Version history (Unlimited), Custom data retention, Onboarding & training, Service level agreement (SLA), Dedicated Account Manager.
  - Private Cloud adds: "On-premises cloud hosting", "Dedicated servers", "Custom security review", "Custom contract".
- The comparison table also shows "$99 per Editor" in the "Additional Editors" and "Legacy Licenses" rows (the exact plan-column allocation was not clearly readable in the display, so it is not tied to a plan here).
- Free plan/trial: no fully free plan. 30-day free trial.
- FAQ "Why is there no free plan?" (opened live) states in summary: unlimited Viewers are free, students/teachers get a free Workspace with 1 Editor seat and institutions get a free Workspace with several seats, "we have no plans to offer an entirely free plan", and "we've been profitable since day one … for more than 10 years".
- Also: "Northstack West is free for education — Apply now", "Need to buy Northstack West via third party? — View our partners directory".
- Disclaimer (verbatim, summary): prices shown are for direct purchase at northstackwest.example, prices on other platforms may differ; "A one-time setup fee applies for Private Cloud plans" (amount not stated); "Additional charges may apply for custom requirements."

### 7.4 About Us — details
- Title: "About Northstack West · What makes us different"; H1: "What makes us different".
- Seven numbered statements:
  1. "We're independent."
  2. "We're not an ad company."
  3. "We respect the privacy of your designs."
  4. "We don't set cookies to track you."
  5. "We don't train on your designs."
  6. "We care about native."
  7. "We stay close to our community."
- Press section: "Need images or press info? — Get in touch with hello@northstackwest.example", media-kit selector (Complete / Logo and guidelines / Icons / Screenshots) and "Download" (not clicked/downloaded).
- No money figures are shown on this page.

### 7.5 Blog — details
- Title: "Northstack West Blog · Latest Posts & Updates"; H1: "Blog"; "Thoughts, features and news from the Northstack West team."
- Categories: All, Learn Design, Inside Northstack West, Latest Features, #MadeWithNorthstack; "Search blog" button; "RSS feed" link (not used).
- Page 1 lists 10 articles:
  1. "Northstack West on Mac at Work — 26 Aug"
  2. "What's New in Northstack West — 20 Feb"
  3. "Introducing Component Variants — 05 Feb"
  4. "Building the World's Best Mobile Design Tool — 15 Jan"
  5. "Say hello to the new Northstack West Web app — 16 Dec 2025"
  6. "How to design a book in Northstack West — 12 Dec 2025"
  7. "Meet the new Northstack West Web app — 05 Nov 2025"
  8. "Everything new in Northstack West's Ghent release — 30 Oct 2025"
  9. "How to prototype multi-step forms — 09 Oct 2025"
  10. "Northstack West's AI-first roadmap — 26 Sep 2025"
- Pagination: "1, 2, 3, 4, 5 … 32, Next".
- "Changelog" section lists: "Ghent (2026.4)", "Web app — Grid size", "Florence (2026.3)".
- No money figures are shown.

### 7.6 Contact — details
- Title: "Contact Customer Support · Northstack West"; H1: "Contact Customer Support".
- Support heading: "We're here to help".
- The form EXISTS and was NOT filled in or submitted: fields "Email address", "Topic" (dropdown containing: Billing question, Account / Workspace Access, Feature Request, Bug Report, Purchase or Renewal Question, Pricing Question, Northstack West for Education, Northstack West Private Cloud, General Question, Refund Request, Data Request, Other), "Workspace URL or license key" (optional), "Your request" (textbox), "Attachments" ("Add a file or drop files here" button, "Maximum 50 MB per file"), checkbox "I agree to the Terms of Service and Privacy Policy", "Send" button.
- "Sign in to get priority support — Sign In"; "or you can email us at hello@northstackwest.example".

### 7.7 Careers — details
- Title: "Careers · Northstack West"; H1: "Careers".
- Summary: fully remote team spread globally; "The best ideas can come from anywhere."
- Benefits listed (8): "Generous annual leave" (30 days), "Remote-first working", "Generous learning budget", "Share options", "Healthcare", "Home office setup", "Yearly retreats", "Flexible working hours" — no salary or money amounts are shown.
- Hiring process (4 steps): "Apply", "Interview", "Challenge", "Meet the team" ("You'll meet your team and a couple of other Northstackers"; "You'll never have more than 4 interviews with us").
- Open positions: exactly one listing — "Open application — Any team — Full time — European Union / United States". No role title or salary figure is shown.

### 7.8 Product / feature pages — details
- Design (https://northstackwest.example): title "Design Tools for macOS – Made for Designers · Northstack West", H1 "An old-school design tool with new-school ideas"; includes "Made for Mac", "Variable Font Options" (Weight 400, Slant 9 — controls not changed), "Flexible foundations", "Make it your own", "Designed to be safe and secure".
- Collaboration (https://northstackwest.example): title "One place to design, share, and collaborate · Northstack West", H1 "One place to design, share, and collaborate"; "A place for everyone", "Get feedback on every version", "A home for everything".
- Prototyping (https://northstackwest.example): title "Northstack West · Prototyping Tools for Everyone", H1 "Build great prototypes. Share them anywhere"; includes an embedded prototype iframe ("Try an embedded Northstack West prototype") — not played/used.
- Developer Handoff (https://northstackwest.example): title "Northstack West · Developer Handoff Tools for Everyone", H1 "Work with developers for free in any browser"; "Inspect anything", "Developer Handoff", "Share your work for free". The Handoff hero image shows "140" and "574" as measurement guides on the canvas, not money.
- AI (https://northstackwest.example): title "AI for Designers — Northstack West MCP Server · Northstack West", H1 "Your designs with your AI"; "Work with your favorite AI apps and agents", "Free and unlimited", "No tokens. No tiers. No extra cost.", "Your designs stay yours", "Try it now", "Docs" / "Learn more".
- All Features (https://northstackwest.example): H1 "All. The. Features."; grouped list under Apps, "Design with ease" (Shapes, Text, Color, Style, Images), "Boost your workflow" (Layout, Advanced editing, Design systems & components), "Stop, collaborate and listen" (Prototype, Collaborate, Export), "Make it yours" (Customize, Extend), "Take designs further" (Web app, iPhone & iPad, Plugins, Northstack West MCP Server).

### 7.9 404 page — details
- Title: "Page not found · Northstack West"; H1: "This page doesn't exist."; "You can check out your options below… or just play with this font's options."
- Buttons: "Home" / "Get Support".
- "Variable Font Options" shows different Weight/Slant values on each load (198/3 at /about, 794/9 at /contact) — values differ per load; this was not measured as an animation.
- URLs returning 404: /about and /contact (not redirects).

## §8 COMPONENTS & INTERACTIONS

- The homepage hero visual rotates automatically (cards change between views without reload); duration not recorded (see §8A row 1).
- The homepage logo strip is a horizontally scrolling marquee; duration/speed not recorded (see §8A row 2).
- The homepage testimonial carousel is a horizontally scrollable row of cards with "Scroll left" / "Scroll right" controls; automatic movement not recorded (see §8A rows 3 and 8).
- The Yearly/Monthly toggle on Pricing changes the displayed prices; in the Monthly view, Professional and Enterprise remain labelled "billed yearly" and the comparison table still shows the yearly prices — reproduce as observed (see §8A row 4).
- The Pricing FAQ "Why is there no free plan?" was opened live (accordion); other FAQ answers were not opened (see §8A row 5).
- The "Thinking of switching tools?" (Framewise) pop-up appears on Pricing and several product pages (Design, Collaborate, Prototype, Handoff, Features): heading "Thinking of switching tools?", text "Let's talk about what you get moving from Framewise to Northstack West.", buttons "Find out more" and "Dismiss" — neither was clicked. The pop-up was not visible on the homepage, About, Blog, Contact, Careers, or AI page views that were read (see §8A row 6).
- "Variable Font Options" on the 404 page shows different values per load (198/3 vs 794/9); not an animation (see §8A row 7).
- The embedded prototype iframe on the Prototyping page was not played/used (see §8A row 9).
- Blog category filters and "Search blog" were not clicked (see §8A row 10).
- The Contact form and footer newsletter form were not filled in/submitted; the newsletter "Sign up" button is disabled (see §8A row 11).
- "Sign In", "Get started", download, "Start your 30-day free trial", "Let's talk" links: anything behind them is not recorded; replica as "#" links / labelled buttons.
- Changelog, Roadmap, Design Resources, Plugins & Integrations, Framewise to Northstack West, Free for Education, Help Center, Documentation, Request a Feature, Community Chatcord, Developer Platform, Service Status, Manage License, Partners, Security, Privacy Policy, Terms & Policies, View & Mirror on iOS, Beta links: not opened; replica as labelled "#" links.
- The About media-kit "Download": not clicked/downloaded; replica as a labelled button.
- Prices: write "$" only. There is NO ISO code on any page.
- Loader: NOT visible — do not build a preloader.
- Cookie banner: NONE — do not build one.
- Video: NO `<video>` element observed — do not build a video tag; video/audio as labelled panels.
- No animated counters or rotating-word effects were observed.
- Hover effects, scroll effects, and any movement on controls that were not clicked are not recorded — not tested.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Homepage hero visual rotates ("New in Northstack West" cards, e.g. "Dr. Jenna Wuest", then a component-variants grid) | Automatic | Hero card changes between views in the same tab | not recorded | Verified |
| 2 | Homepage logo strip marquee | Automatic on load | Visible logo set changes; logos clipped at the edges | 100s linear infinite | Verified |
| 3 | "Why people pick Northstack West" testimonial row scrolls horizontally with "Scroll left" / "Scroll right" | Scroll / click | Row scrolls; controls not clicked | not recorded | Verified |
| 4 | Pricing Yearly / Monthly toggle | Click | Standard $12 ↔ $14; Professional and Enterprise stay $24 / $44 and "billed yearly"; comparison table keeps yearly prices | not recorded | Verified |
| 5 | Pricing FAQ "Why is there no free plan?" accordion | Click | Answer opens | not recorded | Verified |
| 6 | "Thinking of switching tools?" pop-up on Pricing and product pages | Load | Bottom-right pop-up with "Find out more" and "Dismiss" | not recorded | Verified |
| 7 | 404 Variable Font values differ per load (198/3, 794/9) | Load | Not an animation | not recorded | Verified |
| 8 | Testimonial carousel automatic movement | Automatic | Not recorded | not recorded | Not observed |
| 9 | Embedded prototype on Prototyping | Load / interaction | Not played | not recorded | Not observed |
| 10 | Blog category filters and "Search blog" | Click | Not clicked | not recorded | Not observed |
| 11 | Contact and newsletter form submission | Submit | Not submitted; "Sign up" disabled | not recorded | Not observed |
| 12 | Hover / scroll effects | Hover / scroll | Not tested | not recorded | Not observed |
| 13 | Loader | Load | None | — | Does not exist |
| 14 | Video | Load | None | — | Does not exist |
| 15 | Cookie banner | Load | None ("We don't set cookies to track you.") | — | Does not exist |
| 16 | Animated counters / rotating words | Scroll / load | None | — | Does not exist |
Measured general transitions: color .125s ease-out; transform .4s cubic-bezier(.19,1,.22,1).

## §9 FLOWS

- **Site navigation:** header/footer → Homepage / Pricing / About Us / Blog / Contact / Careers / Design / Collaborate / Prototype / Handoff / AI / All Features / 404 for /about and /contact.
- **Pricing toggle:** click "Monthly" → Standard price changes $12 → $14; Professional and Enterprise stay $24 / $44 labelled "billed yearly"; the comparison table still shows the yearly prices. Click "Yearly" again → yearly prices.
- **Pricing FAQ:** click "Why is there no free plan?" → answer opens.
- **Framewise pop-up:** appears on Pricing and product pages → click "Dismiss" closes it (not clicked during observation; in the replica the button closes the pop-up), click "Find out more" destination not recorded.
- **Contact form:** fill fields → click "Send" — not filled in/submitted during observation; not submitted in the replica.
- **Footer newsletter form:** fill Email → click "Sign up" (disabled) — not filled in during observation; not submitted in the replica.
- **Blog:** click a category → list changes (not clicked during observation); click "Search blog" → behavior not recorded.
- No cart/checkout/purchase flow.

## Responsive

- Observation was desktop only (viewport 1919×998). Mobile/tablet layout is NOT verified — do not guess.
- The replica uses a basic responsive layout (columns stacking on narrow screens) as a build choice, not as an observed fact.

## §11 WHAT IS NOT THERE

- No loader/preloader.
- No cookie/consent banner or consent modal.
- No `<video>` element, autoplay, or play button.
- No animated counters or rotating-word effects.
- No free plan (only a 30-day free trial).
- No postal address or phone number in the footer.
- No About page at /about or Contact page at /contact — both are 404, not redirects.
- No salary or salary figures on the Careers page.
- No prices on the About, Blog, Contact, Careers, Design, Collaborate, Prototype, Handoff, AI, or Features pages — only the word "free" with no amount.

## §12 NOT YET CERTAIN

- **ANOMALY — /about and /contact = 404:** https://northstackwest.example and https://northstackwest.example return the site's 404 page, not a redirect. The correct About is /about-us/, the correct Contact is /support/contact/.
- **ANOMALY — NO cookie banner:** no cookie banner on any page that was opened; consistent with the About statement "We don't set cookies to track you."
- **ANOMALY — "Thinking of switching tools?" (Framewise) pop-up:** appears on Pricing and product pages (Design, Collaborate, Prototype, Handoff, Features); not visible on the homepage, About, Blog, Contact, Careers, or AI page views that were read. The "Find out more" button destination is not recorded (not clicked).
- **ANOMALY — Monthly Pricing:** in the Monthly view, Professional and Enterprise remain labelled "billed yearly" and the comparison table still shows the yearly prices ($12, $24, $44, "billed yearly") — reproduce as observed.
- **ANOMALY — "$99 per Editor":** the "Additional Editors" and "Legacy Licenses" rows in the comparison table show "$99 per Editor"; the exact plan-column allocation was not clearly readable, so it is not tied to a plan.
- **ANOMALY — 30-day free trial, NO free plan:** the FAQ "Why is there no free plan?" states there is no plan for a free plan.
- **ANOMALY — "$80,399":** mock-up value in the "Flexible foundations" illustration, not a price — label it as a mock-up.
- **ANOMALY — Variable Font values on the 404 page differ per load:** Weight/Slant 198/3 at /about, 794/9 at /contact.
- **ANOMALY — Auto-rotating hero visual; logo marquee; testimonial carousel:** duration/speed not recorded for all three.
- Mobile/tablet layout.
- Anything behind sign-in ("Sign In", "Get started", download, "Start your 30-day free trial", "Let's talk").
- The result of any "Get started" / download / trial flow.
- FAQ answers other than "Why is there no free plan?".
- Blog articles beyond the page 1 list and blog pages 2–32.
- Changelog, roadmap, help-centre, documentation, and individual community pages.
- The About media-kit "Download".
- The "Search blog" control.
- Carousel/marquee/hero-rotation durations and speeds; hover and scroll effects.
- Video behavior (none seen); cookie behavior on routes not opened.
- Truncated text: long paragraphs in the report are summarized, not quoted in full; full text beyond the summaries is not recorded.
- All findings above are from the live display on 26 November 2026; anything marked "not recorded" was not measured in this session.

## What Does Not Exist
Loader, cookie banner, video elements, animated counters, a free plan, a postal address or phone number, any content behind sign-in, blog pages 2–32, unopened help/changelog/community pages.

## Build
One self-contained `index.html`, inline CSS and JS, hash router with per-view document titles, CSS marquee (100s), rotating hero card, horizontal testimonial row with scroll buttons, working pricing toggle with the anomaly, FAQ accordion, dismissible switching pop-up, contact form that never submits, disabled newsletter button. `prefers-reduced-motion` stops the marquee and hero rotation.

## Verify
- Each view has the H1 and title from §7; the 404 view serves `#/about` and `#/contact`.
- Pricing toggle shows the documented anomaly; Private Cloud reads "Contact for pricing".
- Footer on every view ends with "© 2026 Northstack West B.V."; no external requests.
