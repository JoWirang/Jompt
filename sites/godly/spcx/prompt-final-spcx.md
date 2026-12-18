# BriefcaseOps Group — Process Management & CX Platform Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds premium B2B platform one-pagers: full-screen snapping sections, gold-on-black hero, side dot navigation, numbered steps and a demo request form.

## Goal
Build a 1:1 replica of BriefcaseOps Group (https://briefcaseopsgroup.example), a process management and customer-experience platform for government and business by NORTHGATE iN. One `index.html` with the six-section homepage (tab "BriefcaseOps Group | Process Management & CX Platform for Government and Business") and a bare server error view for `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` (tab "404 Not Found"). Observed 27 Nov 2026.

## Rules
- Copy text verbatim. Build only the copy listed here: the five other module subtitles and the feature names are page-text-only and are not built. The five Features item titles are cut at the viewport edge: build them as fragments with an annotation panel.
- Hero is a static dark dusk-city panel with a faint large "BriefcaseOps Group" watermark (no video element). Build it already clean (the initial dark film frame is not reproduced).
- Hamburger "Menu", "Watch the film", "Request a Demo" and the form were never used: keep them inert; the form never submits.
- No loader, cookie banner or pop-up.
- The error view has no header, logo, nav or footer.

---

# Replica Specification

## §1 Identity
BriefcaseOps Group, English (with an Arabic language button "ع"), B2B platform site. Gold accents, dark hero, white and pale cream content sections.

## §2 Header and dot nav
Floating header over the hero: wordmark "BriefcaseOps Group" (gold/white) left; round language button "ع"; gold "Request a Demo"; hamburger "Menu" (never opened). Six vertical dots on the right edge follow the visible section.

## §3 Hero
Eyebrow "MAKE IT: SMART | FASTER | SEAMLESS"; H1 "More than documentation. Operational excellence starts here."; "One platform to document services, govern processes and improve customer experience — built for government and business."; gold "Request a Demo" and dark "Watch the film"; "Scroll" with a down arrow.

## §4 About (#about)
Label "What is BriefcaseOps Group?"; heading "A platform built for operational teams."; "BriefcaseOps Group helps government entities and businesses document, manage and improve their services, processes and customer experience — in one connected system." Pillars: "Built for government and business" — "Designed around services, processes and customer experience."; "One system for services, processes and CX" — "No scattered documents, tools or spreadsheets."; "Structured, tracked and continuously improved" — "Every process has an owner, a version and a clear next step." Stats "6 Modules", "3 Pillars", "3 Dimensions", "24/7 Access".

## §5 Modules (#modules)
"Six modules. One connected system." — "BriefcaseOps Group connects operations, procedures, processes, risks and customer experience across six integrated modules." Cards: "Operations Documentation", "Process Designer" ("Design service journeys and operational workflows visually, and link them to procedures, services, policies and KPIs."), "Services & Procedures", "Approvals & Governance", "KPI & Reporting", "Customer Experience".

## §6 How it works (#how)
"How it works" — "From documents to daily operations — in four clear steps." "01 Document" — "Capture services, processes and procedures in one structured system."; "02 Link" — "Link every process to owners, policies, KPIs, risks and customer touchpoints."; "03 Track" — "Track execution, service delivery and customer experience in real time."; "04 Improve" — "Use insights to refine processes, improve satisfaction and reduce effort."

## §7 Features (#features)
"What changes when operations are documented"; items (cut at the edge): "Documentation becomes daily practice", "Training new staff becomes easier", "Finding information becomes faster", "Every process has an owner", "Change is tracked and explained". Right: product screenshot carousel panel, caption beginning "Visual process map", with arrows (inert).

## §8 Request a demo and footer (#demo)
Eyebrow "Request a demo"; "See BriefcaseOps Group on your entity's services and operations"; "Book a live session with the NORTHGATE iN team and see how the platform documents your operations, services and customer experience in one place." Bullets: "A live demo tailored to your organisation", "Answers for your operations and technical teams", "In Arabic or English". Form: "Full name *", "Organisation *", "Job title", "Email *", "Phone", "Message (optional)", "Send request →"; note "Your email app will open with a ready message to hello@briefcaseopsgroup.example".
Footer: "BriefcaseOps Group" / "Services, Procedures & CX Platform" / "Developed by" NORTHGATE iN MANAGEMENT CONSULTANCY / EXPLORE: About, Modules, How It Works, Features, Request a Demo / CONTACT: hello@briefcaseopsgroup.example, northgatein.example / FOLLOW: LinkedIn "BriefcaseOps Group on LinkedIn" / "© 2026 Northgate iN Management Consultancy. All rights reserved." / gold round "Back to top".

## §9 Error view
White page, black text, no site chrome: H1 "Not Found"; "The requested URL was not found on this server."; "Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero title reveal | Load | Lines rise and fade in | opacity .9s ease, transform .9s cubic-bezier(.2,.7,.2,1), delays 200/420/640ms | Verified |
| 2 | Section snap | Scroll | Scroll moves section to section; hash updates (#about, #modules, #how, #features, #demo) | smooth scroll | Verified |
| 3 | Dot indicator | Scroll | Active dot follows section, scale 1.5 | transform/background .3s | Verified |
| 4 | Header entry | Load | Header fades in from above | fadeInDown .8s ease | Verified |
| 5 | Section reveal | Scroll | Content fades/rises in | .9s ease | Verified |
| 6 | Menu overlay, film modal, demo buttons, form submit | Click | Never used | — | Not verified |
| 7 | Loader, cookie banner, pop-up | Load | Absent | — | Does not exist |

## Responsive
Breakpoints 1180 / 1023 / 680px: grids drop to two then one column; hero title clamps from about 34px to 74px.

## What Does Not Exist
No prices, no loader, no cookie banner, no pop-ups, no separate About/Contact pages (those subpaths are server errors).

## Build
Single `index.html`, inline CSS/JS, generic rounded sans stack, gold gradient buttons, sections 100vh with CSS scroll-snap on desktop. `prefers-reduced-motion` disables reveals and smooth scrolling.

## Verify
All copy verbatim, error view on the listed hashes, form inert, no external requests.
