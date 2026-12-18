# Vespera 20 — Contract Lifecycle Management Platform (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds enterprise B2B SaaS marketing sites: announcement bars, tabbed product panels, logo marquees, stat rows, industry carousels and demo forms.

## Goal
Build a 1:1 replica of the Vespera 20 site (fictional, https://vespera20.example): a data-first CLM and contracts AI platform. One `index.html` holds the home page (Variant B hero) plus in-page views Platform, Pricing (quote form), About Us and Let's Talk (demo form). English copy verbatim.

## Rules
- Copy text verbatim; text cut with "…" stays cut. Keep "AIContract" (no space) in the hero and "Univeristy" in the footer as displayed.
- Colours (visual estimates): white #FFFFFF page, near-black #111111 text and buttons, orange #F26B21 announcement bar, light grey #F4F5F7 panels, deep navy #0E1B33 for the closing CTA and footer.
- Type in words: clean geometric sans throughout; large bold headings; small uppercase eyebrows. Generic font stacks only.
- Logos, screenshots, videos and the analyst graphic are labelled CSS placeholders. No `<video>`, no iframes, no external resources.
- No prices or currencies anywhere. No loader. Forms never submit.

---

# Replica Specification

## §1 Identity
Vespera 20, enterprise CLM. Two home variants were seen in one session; build Variant B and note Variant A in a comment.

## §2 Announcement bar and header
Orange bar: "CLM PLATFORM TOUR - BETTER CONTRACTS FASTER - WATCH ON DEMAND NOW" with ×. Header: logo, "Platform" (chevron), "Solutions", "Company", "Resources", "Pricing"; black button "Schedule a Demo" (→ Let's Talk). No sign-in link. Dropdown contents were not observed: render labels only.

## §3 Hero (Variant B)
H1 "Turn Contracts Into Business Intelligence With AIContract Management." Sub "The data-first CLM and Contracts AI Platform that accelerates revenue, reduces risk, and turns contract teams into strategic business drivers." White button "Schedule a Demo". Tabs Customization / Pre - Post- Signature (selected) / Analysis over a product screenshot showing "Notifications" and "Reminder — Review Agreement — Reminder: Acme 90-day termination notice window ends June 6. — 2 min ago". Tabs auto-advance every 8s, 300ms fade.
Variant A (documented only): "Close Contracts 90% Faster With AI That Knows Your Business".

## §4 Home sections
1. "Trusted by industry leaders" marquee (40s loop): Alderpoint Bio, Northfield College, Genevra Labs, Hikari Works, Honfield Technologies, Intellis, Hopewell University, Lumio, Mitsuya Heavy Industries, Modera Bio, Rochelle Pharma, Sonora Interactive, Striper Pay, Seaford University, Twitchell Live, University of Palmetto.
2. "INTRODUCING Vespera 20 ASTRA" / "Turn contracts into competitive advantage." — "Astra is a contracts AI platform that helps legal and procurement teams uncover answers, apply their…" — "Explore Contracts AI". Tabs 01 Move Faster / 02 Decide Smarter / 03 Improve Continuously; panel "Move Faster from Review to Decisions" — "Stop spending time searching through contracts for answers. Ask questions, review agreements, and un…". Video panel shows "Unable to play media."
3. "See the business impact of every contract." — "…enterprise CLMsolution that ce…" — "Discover Vespera 20 CLM". Tabs Customization / Pre - Post- Signature / Analysis / Real-time dashboards; panel "Customization without technical hassles" (200ms fade).
4. "Contract Lifecycle Management leaders 6 years in a row." — "Read the Report" — placeholder "Analyst Quadrant Visual".
5. "Our customers love us": 96% Customer Retention Rate · 99% Implementation Satisfaction · 96% Support Satisfaction. Quote "The product itself is remarkably user-friendly and intuitive, making it accessible for users of all…" — Dana Whitfield, Global Contracts Operations Manager.
6. "Point, Click, & Connect" — "…over 1,000 pre-built connect…" — "Explore Vespera 20's integrations": Universal Integrations ("Works with CRM, ERP, database, and 1,000+ other systems."), Instant Setup, E-Signature Built In ("E-signature ready with leading e-signature providers out of the box."), Seamless Approvals.
7. "A trifecta of data, workflows, and AI" — "Learn More": Trustworthy Business Intelligence, AI on the inside™, Autonomous Action, Data Liberation.
8. "Explore by industry" carousel (21 slides, counter "19 / 21", Previous/Next): Manufacturing, Pharma & Biotech, Software & Tech, Business Services, Energy, Financial Services, Healthcare.
9. "Learn more about Vespera 20 and the work we do" — "See All Articles": "Transforming contract review at Datavault Systems with Vespera 20 Astra" (AI / CLM / 22 SEP 2026), "How Arcline Engineering scaled global contract management with AI-powered contract review" (AI / CLM / 17 SEP 2026), "Before You Lead the Function, Lead Yourself: Why Purpose Is the Legal Executive's First Operating De…" (LEGAL OPS / 19 AUG 2026); each "Read More".
10. CTA "Stop managing contracts. Start leveraging them." — "Schedule a Demo" — "Trusted as a Leading CLM Provider".

## §5 Footer
"Contract to Business Intelligence"; socials linkedin, facebook, glassdoor, youtube; "Use your preferred LLM to explore Vespera 20" with assistant-a … assistant-e. Columns SOLUTIONS — BY INDUSTRY, BY FUNCTION, SERVICES, PLATFORM, COMPANY, RESOURCES, CUSTOMER. Address "100 Example Way, Example City, CA 00000". "2026 © Vespera 20 Inc. All Rights Reserved".

## §6 Cookie dialog
Bottom-left on every view: "We value your privacy", consent text, "Customize", "Reject All", "Accept All".

## §7 Views
- Platform: H1 "Accelerate Deals and Mitigate Risk With AI-Native CLM", facts, "8-Stage Contract Life Cycle", 14-week implementation timeline, quote from Kai Brennan (Northgate Supply).
- Pricing: "Get Pricing" form (Business email, First name, Last name, Job title, Company, Product interest: CLM (Includes Astra) / Astra, Country, Submit), ratings ReviewHub 4.5 (101 reviews), SoftRank 4.8 (38 ratings), 50% / 75% / 99% stats. No prices.
- About: H1 "Our mission is to transform contracts from static agreements into powerful drivers of growth.", values carousel (Support, Trust, Curiosity, Accountability, Transparency), journey 2015–2026, 15-person leadership grid (Rowan Ellery CEO, Tobin Marsh CTO, …).
- Let's Talk: H1 "Streamline contract management. Close contracts 90% faster.", three truncated bullets, "Get a Demo" form, stats ↓90% ↓30% ↓75% ↓80% "↑ 9…".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Logo marquee | Auto | Continuous scroll | 40s per loop, linear | Verified |
| 2 | Hero tabs | Click / auto | Panel swap | 300ms ease, auto 8s | Verified |
| 3 | Astra tabs | Click / auto | Panel swap | 300ms ease-out, auto 8s | Verified |
| 4 | CLM tabs | Click / auto | Panel swap | 200ms ease, auto 8s | Verified |
| 5 | Industry carousel | Prev/Next | Slide | 300ms (library default) | Verified |
| 6 | About values carousel | Prev/Next | Slide | Not recorded | Verified |
| 7 | Announcement ×, cookie Customize, dropdowns | Click | Not observed | — | Not verified |
| 8 | Loader | Load | None | — | Absent |

## Responsive
Desktop observed. Below 860px: header links collapse, grids become one column, tabs scroll horizontally.

## What Does Not Exist
No prices, currencies, sign-in link, phone or email, newsletter form, loader or video playback.

## Build
Single self-contained `index.html`, inline CSS/JS, hash routes (#/platform, #/pricing, #/about, #/lets-talk), submit prevented, `prefers-reduced-motion` stops marquee and auto-advance.

## Verify
Tabs switch and auto-advance; marquee loops; carousel counter updates; each view renders; no external requests.
