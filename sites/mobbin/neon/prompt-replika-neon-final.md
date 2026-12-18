# VantageGrid 97 — Project integrations console screen, dark mode (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds an existing screen exactly 1:1: same look, text, numbers, colours, layout, components and behaviour, with nothing added, changed or "improved".

## Goal
Build one self-contained `index.html` (inline CSS and JS only) that reproduces a single desktop-landscape, dark-mode screen of the VantageGrid console: the project page "VantageGrid 97" for the project "default" (Project ID: proud-fog-86735816), as captured in one static Mobbin screen. All UI text is English and must be copied verbatim.

## Rules
- Copy text verbatim: no paraphrasing, no shortening, no case or punctuation changes. "Project ID: proud-fog-86735816", "Microvault Entry ID (SAML SSO)" and "Streamline deployment workflows" stay exactly as written.
- Do not fix original wording. Two tiles share the same tagline ("Add auth and user management" on Clerko and Stitchly); keep both identical.
- Do not change numbers or regions: "proud-fog-86735816" and "US East (Ohio)" stay as they are.
- Add nothing: no extra sections, pages, text, buttons, forms, popups, cookie banners, newsletters, badges, eyebrow labels, marquees, arrow icons or decoration not in this spec. In particular do NOT build any element of the brand's marketing homepage (affiliation banner, hero, capability trio, pricing teaser, closing band) and do NOT build Mobbin chrome (Mobbin top nav, breadcrumb, "Save"/"Copy" buttons, tag chips, "See similar" pill). Do not invent the small per-tile action text; it is only partly readable.
- Keep the interaction model: the search fields, the "All" dropdown, the category tabs, "Copy ID", "Launch" and tile clicks have unverified behaviour; render them as static controls (links/buttons get `data-dead` and do nothing).
- Keep the architecture: one screen only. Other console pages (Branches, Roles & Database, Tables, Monitoring, Restore, Settings, Account Settings) are not built; their links are dead.
- Do not move elements: the "default project" label sits above the project heading; "Project ID: proud-fog-86735816" sits in the project meta row.
- Do not change font weights: headings are medium-bold as observed, never extra-bold.
- No transient animation was observed; add none. The grey placeholder with a spinner seen while the capture loaded belongs to Mobbin, not to the screen; do not build a loader.
- Brand logos are replaced by simple letter marks in small squares; record this as a known difference.
- Colours (all visual estimates, not stylesheet values): page background very dark navy/black (#0a0e14), tile cards dark grey (#141a22), thin borders (#232c38), headings near-white (#f2f4f7), secondary text grey (#8b94a3), dimmed text (#6b7280), grey buttons (#232c38) with a #2e3947 border. Small coloured letter marks for five tiles only: Vertexa black, Netlance teal, Cloudmesa orange, Arcwave orange, Railyard purple; the other 16 use neutral grey. No dominant accent, no gradients.
- Typography: one clean sans-serif family throughout, using a generic system sans-serif stack. Large near-white medium-weight project heading; large white page heading; grey subheading; mid-size white tile names; smaller grey taglines; small grey labels. Small corner radius on cards and buttons; no recorded shadows.
- No external resources of any kind (no fonts, images, scripts or stylesheets from other hosts); no `<img>`, `<video>`, `<audio>`, `<iframe>`.
- Include a `prefers-reduced-motion` rule.
- If a detail is uncertain, pick the version closest to the original screen, never invent, and note it under "Uncertain".
- This replica is for study and design reference only.

---

# Replica Specification

## §1 Identity
VantageGrid, a serverless Postgres platform. Screen: project page "VantageGrid 97" inside the VantageGrid console. SaaS / web app / dashboard, dark mode. Observation: phase 0 on 22 Nov 2026, 21:20–21:24 WIB (browser, Mobbin capture; the visual source of truth). A separate phase-1 note by Tamo audited the brand's marketing homepage, not this screen, and is not used.

## §2 Site map
Multi-page console; only this one screen is built. Sidebar: "Branches", "Roles & Database", "Tables", "Monitoring", "Restore", "VantageGrid 97", "Settings". Top bar: logo "VantageGrid", "Projects" (active), "Account Settings", search field "Search projects, resources, or docs", small avatar. The console sits behind a login and was observed only through the capture. Content is static at capture time; no video, audio, maps or 3D; English only; dark mode with no visible light/dark toggle.

## §3 Layout
Dashboard shell: top bar across the top, vertical left sidebar, main content area to the right of the sidebar. Project header at the top of the content area; then the heading "VantageGrid 97" with its subheading; then the filter/search row; then category tabs; then a grid of 21 integration tiles. Desktop landscape, no phone frame.

Section order (top to bottom): console top bar → project header ("default project" → "default" → meta row) → left sidebar (alongside the content) → heading + subheading → filter/search row → category tabs → tile grid (21 tiles) → cut-off bottom row (not built).

## §4 Top bar
Left: logo "VantageGrid". "Projects" (active), "Account Settings". Right: search field with placeholder "Search projects, resources, or docs" and a small avatar with no name.

## §5 Project header
Small grey label: "default project" (above the back arrow). Back arrow. Large heading: "default". Meta row: "Project ID: proud-fog-86735816" with a copy icon, grey button "Copy ID", "US East (Ohio)", "VantageGrid Auth", button "Launch".

## §6 Sidebar
"Branches", "Roles & Database", "Tables", "Monitoring", "Restore", "VantageGrid 97", "Settings". "VantageGrid 97" is the open page (active state).

## §7 Heading, filter and tabs
- Heading: "VantageGrid 97"
- Subheading: "Connect and extend your project with external services and tools."
- Search field: "Search VantageGrid 97"; dropdown "All".
- Tabs: "All", "Recommended", "Data Access", "Compute", "Auth", "AI Tools", "Observability", "ETL", "Security", "ORM" ("All" active).

## §8 Integration tile grid (21 tiles; pattern: letter mark + name + tagline + small action text)
1. "Vertexa" — "Streamline deployment workflows"
2. "Netlance" — "Easily deploy sites and apps"
3. "Cloudmesa" — "Power global apps at the edge"
4. "Arcwave Marketplace" — "Deploy VantageGrid on Arcwave"
5. "Railyard" — "Run your database alongside your code"
6. "Hasari" — "Connect and query with GraphQL"
7. "Prismo" — "Build fast with type-safe queries"
8. "Drizzly" — "Build with TypeScript ORM"
9. "SQLForge" — "Python ORM and toolkit"
10. "Kyselo" — "Type-safe SQL query builder"
11. "Airlynx" — "Move data to and from VantageGrid"
12. "Fivelane" — "Automate data pipelines"
13. "Datahound" — "Monitor databases and apps"
14. "Sentinela" — "Track app errors and issues"
15. "Microvault Entry ID" — "Secure identity and access"
16. "Microvault Entry ID (SAML SSO)" — "Secure access with SSO"
17. "VantageGrid Auth" — "Add authentication to your app"
18. "Authzen" — "Manage user identity at scale"
19. "WorkNest" — "Enterprise identity and auth"
20. "Clerko" — "Add auth and user management"
21. "Stitchly" — "Add auth and user management"
- The small action text on each tile is only partly readable; show the marker "[action text not fully readable]" and do not invent it.
- The capture is cut off below "Stitchly"; any tiles or footer below are not built.

## §8A Motion Table
The screen is one static capture; no motion was observed working. Do not build any motion from this table without a new live observation.

| # | Motion | Trigger | Status | Duration |
|---|--------|---------|--------|----------|
| 1 | Working "Create project?" dialog (Create opens signup, Cancel closes and returns focus) | click | Not verified — claim from the old homepage note, not a fact; not built | not recorded |
| 2 | Capability blocks reveal on scroll | scroll | Not verified — homepage claim; not built | not recorded |
| 3 | Typing animation creating a sample project row | auto | Not verified — homepage claim; not built | not recorded |
| 4 | Pricing proof points fade in one by one | scroll | Not verified — homepage claim; not built | not recorded |
| 5 | Scroll-triggered section reveals | scroll | Not verified — homepage claim; not built | not recorded |
| 6 | Dark/light mode switch | click | Not verified — homepage claim; not built | not recorded |
| 7 | Text scramble/glitch on load | load | Not yet observed — none seen on this screen | not recorded |
| 8 | Screen loader | load | Not yet observed — the spinner seen was the Mobbin capture loading, not a site loader | not recorded |
| 9 | Hover animation on cards/main buttons | hover | Not yet observed in the static capture | not recorded |

Systematic empty/loading/error/hover states, pagination and load-more were not recorded.

## Flows
No form, cart, checkout or search flow. Only navigation (sidebar/top bar to other console pages, not built) and unverified actions ("Copy ID", "Launch", tile clicks).

## What is absent
No homepage elements (affiliation banner, hero, capability trio, pricing teaser, closing); no large CTA buttons; no prices, stats or tables; no video, audio, maps, 3D or embeds; no language switcher; no visible light/dark toggle; no forms, cart, checkout, popups, modals, cookie banners or newsletter; no visible footer (cut off); no Mobbin chrome. The old note's recommendations (inline prices, explaining "Pondbase", a working "Create project?" dialog) are deliberately not applied: they target the homepage, and the project rule (Miro) forbids adding or changing anything.

## Uncertain
- Grid column count not recorded (the replica uses 3 columns as an approximation).
- Reading order of the 21 tiles follows the phase-0 listing; exact per-row order not recorded.
- Per-tile action text only partly readable.
- Cut-off bottom row: tiles below "Stitchly" and any footer unknown.
- Active-state styling of sidebar/tabs, exact back-arrow position, exact shape of "US East (Ohio)" / "VantageGrid Auth" / "Launch" not recorded in detail.
- Logo colours recorded for 5 brands only.
- All hex values are visual estimates; no font name is published.
- Page title tag, header scroll behaviour and control behaviour not recorded.
- The Mobbin "See similar" pill covers the lower middle of the capture; hidden text is not invented.

## Responsive
Observed on desktop landscape only. Tablet and mobile layouts are unverified; the replica's basic fallback (2-column grid at ≤1100px, 1 column with the sidebar hidden at ≤760px) is an assumption, not an observation.
