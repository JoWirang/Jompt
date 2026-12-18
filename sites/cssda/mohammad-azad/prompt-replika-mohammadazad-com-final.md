# Orrin Vale — Product Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, dense portfolio sites with a pinned hero column, a scrolling project feed and a detailed case-study view.

## Goal
Build a 1:1 replica of the Orrin Vale portfolio (fictional product designer and UI engineer, https://orrinvale.example). One `index.html` with two views: the home page and the case study "Security Maturity Assessment" (hash route `#/sma`, opened from the first work card; "All work" and the logo return home). English copy verbatim, with an Arabic right-to-left sample on the case study.

## Rules
- Copy text verbatim; keep truncated strings truncated ("ANGU...") and never complete typewriter fragments.
- Typewriter cycles exactly these four captured fragments, each shown 3 s (stand-in): "A Orrin Vale UX Des|", "A Orrin Vale Design Lead |", "A Orrin Vale UI Devel|", "A Orrin Vale UI Orrin Vale |". Cursor blinks 1 s infinite (measured).
- Maturity numbers: home card shows "3.44 MATURITY, OUT OF 5" (a second load showed 3.39; record only), case study shows "3.42". Do not reconcile.
- Colours: near-black charcoal page, white text, dim grey secondary text, mint accent #59ffc0 (second mint #23d5ab) for "Design for Decisions", the active tab underline and hovers; dark grey buttons with thin borders. Case study: very dark navy (#0d1b2e / #0a1422) with a faint hex grid, bright blue accent, red "before" column.
- Type: generic stacks only. Bold clean sans for hero and card titles, small sans for body, small grey caps for card labels, small blue monospace eyebrow on the case study.
- Imagery is CSS gradients or inline SVG only. Desktop observed at 1919 x 998; other sizes not verified.

---

# Replica Specification

## §1 Identity
Fictional product designer portfolio "Orrin Vale". Hex "O" logo plus the name top left. Browser title "Orrin Vale | Product Designer & UI/UX Engineer". No login, no cookie banner. A "PORTFOLIO / LOADING" progress screen appeared only on reload (build it as a short first-load overlay, skipped under reduced motion).

## §2 Top navigation
"Orrin Vale" / "Work" / "Products" / "Templates" / "Labs" / "Awards" / "About me".

## §3 Hero (left column, sticky, about 40% width)
Typewriter line (see Rules). "Design for Decisions" in mint. "I turn complex ideas into intuitive digital experiences, combining thoughtful design, technology, and creativity to build products that solve real problems." Buttons "About Me" and "Get In Touch" (hover: mint fill, dark text, white corner brackets).
"Explore": "Company & client work 20" / "Products 05" / "Labs 02". "Featured": "Lumenix" / "Qalam App" / "Tower of Sails". Social row: "Shotboard" / "Folioline" / "Linkfolk" / "Framekit" / "StyleDuel.example".

## §4 Work feed (right column, scrolls)
Tabs "Work" (selected, mint underline) / "Products" / "Templates" / "Labs" / "Awards". Twenty cards, each with an image panel, a grey caps label, a title, a "<Title> · Case Study" line and tags. Hover: image zooms slightly, title turns mint, mint shadow.
1. "COMPANY PROJECT · ENTERPRISE WEB APP" / "Security Maturity Assessment" / "3.44 MATURITY, OUT OF 5" / Framekit, UX Lead, Arabic RTL
2. "COMPANY PROJECT · SECURITY RISK & FINDINGS MONITORING" / "Security Risk" / "TOOLS & PLATFORMS Sass npm Strapkit LUMENIX windcss Materiocss ANGU..." / Framekit, Dashboards, Arabic RTL
3. "COMMAND CENTER & INCIDENT RESPONSE" / "iWatch Command Centre" / Framekit, 3D map, Live video
4. "VISITOR MANAGEMENT SYSTEM" / "Visitor Monitoring" / Framekit, Heatmap, High security
5. "FACILITY ACCESS & IDENTITY" / "iTrace Facility Access" / Framekit, Turnstiles, Enterprise
6. "CASE MANAGEMENT & RESOLUTION" / "Case Management" / Framekit, Arabic RTL, Enterprise
7. "HIRING & TALENT ACQUISITION" / "iHire Hiring, Verified" / Framekit, Approvals, Enterprise
8. "HIRING & TALENT ACQUISITION" / "Dar Company Workspace" / Framekit, Page builder, 20+ apps
9. "TASK & SUPPORT OPERATIONS" / "Projects & Help Desk" / Framekit, Gantt, Help Desk
10. "ASSET TRACKING & MANAGEMENT" / "Assets Management System" / Framekit, HTML, SCSS
11. "CUSTOMER SUPPORT" / "Ticketra Support Platform" / Framekit, Ticketing, SaaS
12. "AI & DOCUMENT INTELLIGENCE" / "AI Document Chat" / Framekit, AI, Light & dark
13. "WEATHER & AGRICULTURE" / "Skyward & Kheti Mausam" / Framekit, Weather data, Maps
14. "WEATHER & AGRICULTURE" / "Kheti Mausam for farmers" / Vectra XD, Ionix
15. "HR & WORKFORCE" / "Attendance Management" / Framekit, Dark & light
16. "DELIVERY & LOGISTICS" / "Livery for riders" / Framekit, User tested, Mobile
17. "FOOD DELIVERY" / "Food on Wheel" / Framekit, Maps, Light & dark
18. "FOOD DELIVERY" / "Jaye Home Food" / Framekit, 3 apps, Mobile
19. "DIGITAL BUSINESS CARDS" / "Cardly Business Cards" / Framekit, QR Code, Mobile
20. "E-COMMERCE & RETAIL" / "Lindora Furniture Store" / Framekit, E-commerce, User research
(Labels 3–20 are all prefixed "COMPANY PROJECT · ".) End link "Explore More Portfolio".

## §5 Tools strip
"TOOLS & PLATFORMS" with text logos: Vectra XD, Framekit, SlideDeck, Vectra Draw, PixelForge, HTML, CSS, Sass/SCSS, npm, Strapkit, Lumenix, Wind CSS, Materio CSS, Angulate, jQuery, JS, Ionix, ShopCart, PressCMS. No other footer text.

## §6 Case study view
Bar: white hex logo, "/", shield icon, "Security Assessment"; pills "Overview" / "Flow" / "Screens" / "Scoring"; blue button "All work".
Eyebrow "◆ COMPANY PROJECT · ENTERPRISE WEB APP". H1 three lines "Security / Maturity / Assessment" ("Assessment" blue gradient). "One platform to assess, score and approve the security of 100+ departments, instead of email and Excel." Buttons "Explore the screens" (blue) and "The scoring engine" (dark grey). Stats "UX/UI Lead / MY ROLE", "8 / USER ROLES", "49 / SCREENS". Tilted dashboard mockup "SMA · Auditor dashboard" with "Pending Validations 14 4 High Weight", "Campaigns Active 2 out of 17", "Frameworks Managed 3", "Reports Generated 7 3 Published", "Scoring Distribution" (Validated 50%, Disputed 35%, Pending 15%), "72% Completed (34 / 47 controls)". Small card "3.42 / MATURITY, OUT OF 5" with a blue arc gauge.
OVERVIEW: "◆ OVERVIEW" / "From email chains to one source of truth" / "THE SHIFT". Red "✉ BEFORE · EMAIL & EXCEL": "Files lost in email chains", "Scores worked out by hand", "No one knew who was late", "Whole reports sent back" (struck, ✕). Blue "AFTER · ONE PLATFORM": "One source of truth", "One scoring engine, used everywhere", "A deadline on every step", "Only flagged items reopen" (✓). Dashed arrow between columns.
FLOW: "An assessment moves between the security team and the department." / "Tap a step to see who acts." Nine hex steps "01 Prepare" … "09 Publish" (Prepare, Answer, Validate, Report, Review, Approve, Acknowledge, Sign off, Publish). Detail "04 Report / Scores lock and the platform drafts the report." with pill "◆ AUDITOR"; "Every return is partial / Only flagged items unlock. Everything else stays frozen."; "Two-hop rule / Approvers never reach the SPOC directly. Returns go through the auditor." "FOUR DOMAINS, ONE SCORE": "CONTROL → FUNCTION → DOMAIN → DEPARTMENT → ORGANISATION"; "IT Security", "OT Security", "Fraud & Corruption", "Physical Security"; "50 to 60 controls per assessment, each scored 0 to 5 with its own weight." "ARABIC FIRST": "Right to left by default, English second. Every screen, report, alert and empty state exists in both."
SCREENS: only the top of a browser mockup "SMA · Framework library" (cut off).

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | "PORTFOLIO / LOADING" progress bar | reload | unverified timing |
| 2 | Typewriter fragments + cursor blink 1 s | load, loop | verified (3 s per fragment is a stand-in) |
| 3 | Maturity number differs per load | load | recorded only |
| 4 | Hero column sticky while feed scrolls | scroll | observed |
| 5 | "Get In Touch" mint fill + corner brackets | hover | observed, no timing |
| 6 | Card image zoom + mint title + mint shadow 0.4s | hover | observed |
| 7 | Step pills select a flow step | click | build stand-in |

## Responsive
Only desktop observed. Below 900px stack hero above the feed and remove sticky.

## What Does Not Exist
Cookie banner, forms, login, footer text beyond the tools strip, full typewriter phrases, the rest of the SCREENS section.

## Build
One `index.html`, inline CSS/JS, hash routing (`#/` and `#/sma`), CSS/SVG imagery, `prefers-reduced-motion` stops the typewriter, loader and zooms.

## Verify
Four typewriter fragments only; card 1 reads 3.44 and the case study 3.42; card 1 opens the case study; no external requests, no video.
