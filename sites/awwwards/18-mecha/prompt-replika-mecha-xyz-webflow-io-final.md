# SyncHarbor Two — Automation Investment Firm Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp, document-like investment sites: elegant serif manifestos, boxed navigation and pinned index lists.

## Goal
Build a 1:1 replica of SyncHarbor Two (SyncHarbor Two Capital), a fictional firm that deploys robotics and AI into legacy industries. One `index.html` with the long home view and a hash view `#/blog`. English copy verbatim.

## Rules
- Keep numbers exactly: "25%", "52%", "76%", "25,000+", "$16K", "92%", "478M", "$1M", "$1.5B+ AUM", "100".
- "AUTOMATED SORTATION 76%" belongs to Nextcycle Recovery only.
- Investment rows never open detail pages; all stats show at once (no count-up, no accordion).
- Do not invent blog posts, form success messages, prices or team photos.
- Photos and the 3D "M" graphic are labelled image placeholders, not drawings.
- Generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
SyncHarbor Two — https://syncharbortwo.example. SOTD 31 Oct 2026, 7.28/10; DEV 7.27/10. By broadlab and Gustaw Lenart.

## §2 Look
White #FFFFFF and pale blue-grey #E9EDEF, black text, a burgundy-magenta block (about #7A1E3C). Elegant serif headlines, stencil-like geometric wordmark, small uppercase sans.

## §3 Preloader and header
A huge cropped "SyncHarbor Two" wordmark with a counter bottom-left reaching "100". Header: wordmark, boxed "INVESTMENTS", "TEAM", "CONTACT", "BLOG", a "Join the revolution" link and a small "100".

## §4 Hero (split)
Left: large 3D line-art "M" placeholder (still at rest; the cursor becomes a small black square over it) and a live date and time line. At its foot "INVESTMENTS" / "01 NEXTCYCLE RECOVERY" / "02 KNEADWELL" / "03 THE NON-FICTION REVOLUTION". Right: "MANIFESTO" with a chip icon; "Robotics will knock over the global economy. SyncHarbor Two deploys physical automation into legacy industries"; pills "PE DISCIPLINE", "VC UPSIDE"; burgundy block "Join the revolution".

## §5 Investments
Left list pinned; clicking an item swaps the right panel at once and bolds and underlines the item.
- NEXTCYCLE RECOVERY — "NEXTCYCLE.EXAMPLE" — "WASTE MANAGEMENT / ROBOTICS & AI" — "Nextcycle Recovery. SyncHarbor Two Capital's Nextcycle Recovery uses AI and robotics to boost recycling. In eight months, automation raised recovery by 25%, cut manual work, halved Millbrook plant staff, and Verdant Haul saves $1M monthly with real-time data. Read more." — INCREASE IN MATERIAL RECOVERY RATE 25% · HEADCOUNT REDUCTION 52% · AUTOMATED SORTATION 76%
- KNEADWELL — "KNEADWELL.EXAMPLE" — "HEALTHCARE / DEEPTECH" — "Kneadwell. Kneadwell is a Port Ellery-based startup that developed the world's first AI-automated massage platform using 3D body mapping. It scales high-end wellness by digitizing human touch, removing the labor constraints of traditional therapy. Read more." — MASSAGES DELIVERED 25,000+ · MONTHLY PARTNER REVENUE $16K · GUEST SATISFACTION RATE 92% · ESTIMATED AUDIENCE REACH 478M · SOCIAL MEDIA SENTIMENT POSITIVE. Its photo has a pale-blue octagon play button and does not autoplay.
- THE NON-FICTION REVOLUTION — "VENTURE CAPITAL / ROBOTICS / SyncHarbor Two" — "The non-fiction revolution. SyncHarbor Two buys and builds operationally complex businesses in fragmented industries, deploying automation and physical AI to drive growth and harden operations. Built for venture-scale returns with private equity risk profiles." — PHYSICAL AUTOMATION · INDUSTRIAL SCALE · OPERATIONAL BUSINESSES · GROWTH · ASSET LONGEVITY · PROVEN

## §6 Team
"The edge isn't the thesis. It's the people executing it." Each with a "(LinkedIn)" link and tags:
1. ROWAN MACKLIN, FOUNDING PARTNER — "First investor in Orbitlane (unicorn in ~2 years). Joined Rydr in 2010 as third employee and scaled engineering to 5000+." — ANGEL INVESTOR, 100+ TRANSACTIONS, ORBITLANE FIRST INVESTOR, RYDR FOUNDING ENGINEER, RACEFOIL CO-OWNER, SOLSTICE VENTURES PARTNER
2. MILES SWANSON, FOUNDING PARTNER — "Co-founded Rydr's Self-Driving Vehicles Group. Led acquisition of robotics teams and robotaxi strategy. Led Applied Math & engineering across carpooling and routing." — ANGEL INVESTOR, 100+ TRANSACTIONS, SOLSTICE GROUP MANAGING PARTNER, SYNAPTA TECHNICAL STAFF MEMBER, RYDR ENGINEER, SOLSTICE VENTURES PARTNER
3. GIDEON WALSH, MANAGING PARTNER, PE — "Managing Partner at SyncHarbor Two Capital. 20 years in investing and finance. Former CDO at Tamsin & Dorr Partners with 400+ acquisitions." — TAMSIN & DORR PARTNERS PRIVATE EQUITY, CLIFFSIDE CAPITAL PARTNERS CONSOLIDATION, KVR TRANSACTION SERVICES, UNIVERSITY OF NORTHMERE EDUCATION, 400+ ACQUISITIONS, STRATEGIC GROWTH
4. DEV CORTEZ, PARTNER, OPERATIONS, ROBOTICS, AI — "Partner at SyncHarbor Two Capital focused on AI, startups, and M&A. Co-founded multiple AI companies. Former CPO at Pylon's AI division and EIR at Alder Institute for AI." — PYLON AI OPERATIONS, AIA RESEARCH OPERATIONS, PROXIMA AI ROBOTICS, GRAPHITE MANUFACTURING, STANMORE UNIVERSITY EDUCATION
5. CASEY KELLAND, PRINCIPAL PRIVATE EQUITY — "Principal at SyncHarbor Two Capital leading Finance & Operations. 10+ years in investing and capital markets. Former Director at Relay Automation and Waybill." — SOLSTICE GROUP COO, RELAY AUTOMATION FINANCE DIRECTOR, WAYBILL DEVELOPMENT DIRECTOR, CK CAPITAL PARTNERS PRIVATE EQUITY ASSOCIATE, RVD CAPITAL MARKETS ANALYST
6. MARTIN GOLDING, FOUNDING ADVISOR — "Founder & CEO of GridSpire Capital ($1.5B+ AUM). Former Harrow Lyle executive and systems engineer in energy industry." — GRIDSPIRE CAPITAL CO-FOUNDER & CEO, HARROW LYLE VICE PRESIDENT, SORREL & LIND SYSTEMS ENGINEER, HUDSON GATE SCHOOL MBA GRADUATE, UNIVERSITY OF VALMARIN B.S. SYSTEMS ENGINEERING

## §7 Contact and blog
"Invest with us, share an opportunity, or make an inquiry." Fields "NAME*", "EMAIL*", "MESSAGE", button "Send message" (sends nothing). "PRIVACY POLICY", "hello@syncharbortwo.example". Blog view: header plus "[Blog index not observed]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Preloader counter to 100, hero reveal | load | verified |
| 2 | Investment list pinned | scroll | verified |
| 3 | Panel swap | click | verified |
| 4 | Black square cursor on the "M" | hover | verified |
| 5 | Live date and time, parallax, rotating "M" | — | unverified (only a plain clock is built) |

With `prefers-reduced-motion`: no preloader.

## Responsive
Not verified. Under 820px stack the split columns and wrap the nav.

## What Does Not Exist
Popups, cookie banner, newsletter, login, cart, pagination, filters, search, video autoplay, audio, map, language or theme toggle.

## Build
One `index.html`, inline CSS and JS, sticky list, tabbed panel, hash view for the blog.

## Verify
- Three panels with the right stats; six team members.
- No external requests.
