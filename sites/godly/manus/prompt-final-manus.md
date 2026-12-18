# Solstice Works Two — AI Agent Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, minimal AI-product landings: an off-white page, a centred serif question, a large prompt box and pill suggestion chips.

## Goal
Build a 1:1 replica of Solstice Works Two (fictional general AI agent, solsticeworkstwo.example) as one `index.html` with hash views: home (default) and Pricing (`#/pricing`). About, Blog and the two 404 pages (contact, careers) are documented in the spec file. English copy verbatim.

## Rules
- Copy text verbatim; invent no testimonials or copy.
- Near-white background, near-black text, a dark pill primary button, grey chips, a green status dot. Serif only for the hero H1 (36px, centred); system sans elsewhere. Radius mostly fully rounded (9999px).
- The hero video thumbnail is a labelled panel (still of a person at a computer, round play button, caption "Introducing Solstice Works Two 2.0"), never a player; no `<video>`.
- The Black Friday countdown ticks every second from "3 days 05:08:34".
- Verified motion: hero H1 fade-in (0.5 s cubic-bezier(.22,1,.36,1)), header fade-in (0.4 s cubic-bezier(.33,1,.68,1)), countdown tick, rolling price digits (duration not recorded), button hover 0.15 s cubic-bezier(.4,0,.2,1). Sticky header.
- No loader, no cookie dialog.

---

# Replica Specification

## §1 Identity
Solstice Works Two — "What can I do for you?" AI agent. English. Desktop observed.

## §2 Announcement bar and header
Bar above the header (not sticky) on home: "Up to 33% off this Black Friday" + "Ends in 3 days 05:08:34". Sticky header: logo "Solstice Works Two"; "Product", "Solutions", "Pricing", "Resources", "Company"; right "Sign in" and dark button "Try Solstice Works Two Free".

## §3 Hero
H1 "What can I do for you?". Input placeholder "Ask anything" with controls "Model", "Slides", "+", "Browse", "Attach", "Record". Chips: "📊 Create an Excel file", "🌐 Build a website", "🗺️ Research a city", "🎥 Create a video", "🧑‍💼 Analyze my resume". Then the video thumbnail panel "Introducing Solstice Works Two 2.0".

## §4 Closing block
H2 "Less structure. More time for what actually matters." Download summary for iOS, Android, macOS, Windows; buttons "Download for Mac" and "Download for Windows"; line "iOS, Android, macOS, Windows".

## §5 Footer
Icon-only socials (X, Linkwork, Tubeview, Snapgram, Chatroom, Clipstream). Products — Solstice Works Two 2.0, Pricing, Changelog, Download, Solstice Works Two API, Solstice Works Two on Mobile. Resources — Solstice Works Two Academy, Solstice Works Two Blog, Solstice Works Two Template Gallery, Solstice Works Two MCP, Solstice Works Two Status, Solstice Works Two Brand Kit. Solutions — Marketing, Sales, Education, Legal, Design, Engineering, Research, Product Management. Company — About us, Careers, Contact us, Terms of Service, Privacy Policy, Security & Trust, Do Not Sell or Share My Personal Information. Bottom: "© 2026 Solstice Works Two", "English", "All Systems Operational" with a green dot.

## §6 Pricing view
Black Friday bar below the header ("Ends in 3 days 05:07:48"). H1 "Solstice Works Two Pricing Plans". Toggle "Monthly" / "Annually · Save up to 33%" (Annually selected). Free "$0 / month" — 300 credits / day; Pro "$17 / month" "billed yearly" — 4,000 credits / month; Max "$134 / month" with "$200" struck, "$1,600 for first year, then $2,000/year, before tax", badge "33% OFF", 40,000 credits / month. "Get Started" on all three. Monthly prices and the feature list below the fold were not observed: do not build them.

## §7 Other pages (spec only)
About: display text "About Us" (not an H1), robot hand and human hand painting, "Our Mission" — "To extend human reach by giving everyone the code to leverage their life." Blog: H1 "Blog", featured "Introducing Solstice Works Two 2.0" (Product · September 28, 2026), "Recent posts" with filters All, Academy, Customer Stories, Product, Resources, Other; posts "How to Make Gamekit Games with AI — No Coding Required", "Meet Solstice Works Two 2.0: Built for Serious Work — Introducing Data Agent and Agent Mode", "Rebuilding Solstice Works Two: What it takes to deliver a great AI product". Contact and Careers: plain white "404" / "This page could not be found.".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Hero H1 fade-in | load | verified | 0.5 s cubic-bezier(.22,1,.36,1) |
| 2 | Countdown ticks | every second | verified | 1 s step |
| 3 | Rolling price digits | load | verified | not recorded |
| 4 | Header fade-in, sticky | load / scroll | verified | 0.4 s cubic-bezier(.33,1,.68,1) |
| 5 | Button hover | hover | verified | 0.15 s cubic-bezier(.4,0,.2,1) |
| 6 | Video thumbnail playback | — | not verified | — |
| 7 | Marquee, shimmer, cookie modal | — | not verified | not built |

## Responsive
Desktop observed. Under 768px nav collapses, chips wrap, pricing cards stack.

## What Does Not Exist
Video player, testimonials, loader, cookie dialog, monthly price figures.

## Build
One `index.html`, inline CSS/JS, hash routing, live countdown, rolling-digit price effect, `prefers-reduced-motion` disables fades and rolling.

## Verify
H1 "What can I do for you?"; countdown ticks; pricing $0 / $17 / $134 with "$200" struck; no external requests.
