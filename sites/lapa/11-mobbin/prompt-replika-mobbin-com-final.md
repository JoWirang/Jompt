# Northstack Two — SaaS Design Reference Library (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild Northstack Two (northstacktwo.example), a fictional mobile and web design reference library, exactly 1:1: layout, copy, numbers, colours, components, motion and behaviour, without adding, changing or "improving" anything.

## Goal
Build a self-contained replica: Homepage (`index.html`), Pricing and Explore views, all sharing one header, footer and a dark cookie banner bottom left. English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim; do not paraphrase, shorten or change capitalisation or punctuation. Do not fix typos.
- Do not change numbers, prices or dates. Prices are in Rupiah as observed: "Rp160,000" stays "Rp160,000" (never "$10" or "Rp160.000"); "1,200" stays "1,200".
- Add nothing that is not in this spec. The cookie banner exists on this site: include it. There is no "Android" tab in the library preview.
- Keep the interaction model: iOS/Web tabs stay tabs, the Yearly/Quarterly toggle stays a toggle, the FAQ stays a closed accordion, "Show next icon" swaps the brand icon inside the headline, the footer wordmark keeps its icon-drop interaction.
- Keep three pages; do not merge or add pages. Keep the cookie banner bottom left and the brand icons inside the hero headline.
- Headlines bold, body regular; never extra-bold.
- The headline animates from blur to sharp on load; a blank icon slot on first capture is a loading state, not the final state.
- App screenshots and brand logos are copyrighted: use labelled mockups, silhouettes or gradients with the same composition.
- Unknown content is marked "[...not captured...]"; never invent it.

---

# Replica Specification

## §1 Identity
Northstack Two — northstacktwo.example — SaaS design-inspiration library. Categories: Design, Software, Productivity, SaaS. Colours: black and white. Typeface: a geometric sans (generic stack). Description: "The world's largest mobile & web design reference library. Featuring over 1,200 iOS, Android & Web apps." Colours (estimates): white #FFFFFF background, black #000000 text, grey body #6E6E6E, black pill buttons with white text, light grey pills #F2F2F2, light panels #F5F5F5, small multicolour brand icons (e.g. coral #FF5A5F), dark cookie banner #1A1A1A. Full-pill buttons, small card radius, no heavy shadows.

## §2 Header
Left: wordmark "Northstack Two". Menu: "Explore", "MCP", "Customers", "Pricing". Right: "Sign in", black pill "Join for free". Transparent at top, gains a blurred white background on scroll.

## §3 Hero
Bold large headline: "Where [icon] teams and agents [icon] find designs [icon] that work." (an earlier capture read "Where [brand icon] teams like yours find design inspiration."). Three inline icon slots auto-cycle continuously; "Show next icon" swaps the first slot.
Subcopy: "The world's largest mobile & web design reference library, featuring over 1,200 iOS, Android & Web apps. Use Northstack Two to find inspiration, save favorites, build collections, and explore patterns."
Buttons: black pill "Join for free"; light grey pill "See plans →". Below: "Search iOS, Android & Web flows".

## §4 Logo strip
Label "Trusted by world-class teams". Twelve fictional brand marks in a row: Halden, Rivo, Soundly, Metaform, Wiseport, Brexa, Vertex, Dashly, Notebook, Monza, Intercross, Striper.

## §5 Library preview
Tabs "iOS" / "Web". Sub-tabs "Latest" / "Most popular" / "Top rated" / "Animations". Button "Filter". Chips: "Food & Drink", "E-commerce", "Social", "Finance", "Health & Fitness", "Music", "Communication", "Education", "Travel", "Entertainment". Grid of phone screenshots (render as gradient phone mockups). Further sections that fade in: "Design research took hours. Now, it's one search." and "One library for all your needs." with Apps / Sites / Screens / Flows / Animations / UI Elements.

## §6 MCP, Customers, Finance+, final CTA
- MCP: "Browse. Build. Ship — with your favorite AI tools." / "Use the MCP server to bring design reference into your tools, your editor, and your agents." Buttons "Browse the MCP directory" and "Get started".
- Customers section and "Finance+" section exist; copy not captured — show only section markers.
- Final CTA: "Find inspiration from the world's best apps" — buttons "Get started — it's free" and "See plans".

## §7 Pricing
Toggle "Yearly" (selected) / "Quarterly", label "Save 33%".
- Pro: "Rp160,000/month billed yearly" (quarterly Rp240,000/month, struck through when Yearly). "For individual designers."
- Team: "Rp256,000/member/month billed yearly" (quarterly Rp384,000). "For teams of 2+."
- Enterprise: "Custom" — "For large teams with specific requirements." — "Talk to sales".
- Finance+: "Rp6,384,000/month billed yearly" — "For fintech teams, with Finance+ as an add-on".
- Free plan: "No credit card required." (price not captured).
Features (combined list): unlimited search, filter by app type, curated content, iOS flows, Web flows, full flows, 4K image downloads, pattern library; Pro adds 40% off MCP add-ons, 50% off Finance+ add-on, no ads, priority support.
FAQ, 7 closed questions, answers marked "[Answer not verified — the FAQ answers were not opened during observation.]": "What is Northstack Two?" / "How does the free plan work?" / "Which platforms do you support?" / "Do you offer a student discount?" / "How does the MCP server work?" / "What is Finance+?" / "How do I cancel my subscription?"

## §8 Explore, footer, cookie banner
- Explore: reuses the library preview pattern (search, tabs, sub-tabs, Filter, chips, phone grid) with a note that it was not observed separately.
- Footer tagline: "Search flows, elements, and design systems, and connect your favorite AI tools". Columns Product / Browse / MCP / Company (links not captured). Giant wordmark with the button "Drop app icons from the letter M"; app icons fall and scatter over the letters.
- Cookie banner, dark, bottom left, appears after load: "We use cookies to improve your experience. By continuing to browse, you agree to our cookie policy." Buttons "Accept" / "Deny"; "Deny" removes it instantly.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Headline blur to sharp, staggered | load | Blur/fade-in to sharp |
| 2 | Three inline icons auto-cycle | continuous | All three slots change within ~5 s |
| 3 | "Show next icon" | click | Swaps the first icon |
| 4 | Cookie banner | load | Appears after load, no preloader |
| 5 | "Deny" | click | Banner removed instantly |
| 6 | Nav background | scroll | Transparent to blurred white |
| 7 | Sections fade in | scroll | No pinning or parallax |
| 8 | iOS/Web tabs, sub-tabs | click | Grid content swaps |
| 9 | Yearly/Quarterly | click | Rp160,000↔Rp240,000, Rp256,000↔Rp384,000 |
| 10 | FAQ accordion | click | Opens/closes, starts closed |
| 11 | Footer icon drop | click | Icons fall onto the wordmark |

## Responsive
Observed on desktop only; tablet and mobile are unverified. Stack the header menu, hero and pricing cards to one column under 800px.

## What Does Not Exist
No loader, no forms, no popups other than the cookie banner, no video, audio, maps or 3D, no language switcher, no dark mode toggle, no pagination or infinite scroll, no USD prices, no Android tab. Not captured: Customers and Finance+ copy, footer links, FAQ answers, Free price.

## Build
HTML + CSS + JS, self-contained, no external requests. Same header, footer and cookie banner on all views. Prices in Rupiah as written. Copyrighted imagery replaced with labelled gradient mockups. Respect prefers-reduced-motion.

## Verify
Compare replica and source side by side, page by page. Report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low), ordered from wrong architecture/type/interaction, to missing or invented elements, to changed copy or numbers, to small details.
