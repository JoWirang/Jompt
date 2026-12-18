# VantageGrid Digital — AI Marketing System SaaS Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp, confident SaaS landing pages: white canvas with black sections, tight bold sans headings, a floating pill header, live-looking product cards and auto-advancing tabs.

## Goal
Build a 1:1 replica of the VantageGrid Digital home page, a fictional AI marketing platform with managed teams. Tab title "VantageGrid Digital — A marketing system built around your business". English copy verbatim. One self-contained `index.html`.

## Rules
- Copy verbatim; truncated lines end with "..." as observed. No invented answers for closed FAQ items.
- No product prices anywhere; money figures appear only as stats and in-product examples.
- No loader, no cookie banner, no pop-up. Photos are CSS placeholders; no `<video>`.
- Palette: white #ffffff, near-black #111111, very light grey cards, grey subtext. One neo-grotesque sans (generic stack); headings large, bold, tight.
- Motion from the source CSS: hero second line fades from light grey to black (1.3s cubic-bezier(.22,.61,.36,1), 1s delay); viewport fade .42s ease and rise .72s cubic-bezier(.16,1,.3,1); tab fade .32s; header morph pill→bar .34s cubic-bezier(.4,0,.1,1); spinner 1.4s linear.

---

# Replica Specification

## §1 Identity
Logo "V" (up-arrow icon) + "VantageGrid Digital". Nav "Platform", "Services", "Customers", "Company"; right "Sign in" and black "Book a demo".

## §2 Hero
H1 "A marketing system built around your business." Sub "We connect your business knowledge, data and tools to automate the work that drives profitable growth." ("profitable growth" underlined). Buttons "See how it works", "Book a demo"; control "Pause the work". Collage of lifestyle/product panels with an action card: "One action needs your yes" / "Olive Oil to new customers" / "+$380 a day ad budget · $22–28k revenue in 21 days" / "Rule: Fast seller with no ads" / "Publish" / "Look first" / "Hold".

## §3 Customer logos
Horizontal marquee with "Pause the customer logos": Duraglass, Revvo, lipid9, Sleepwell, SoftStep, TRYP, Hufton, Parivo, Lune Tonic.

## §4 How your system gets the work done.
Sub "Ads tested, paused and promoted for you." App preview with tabs Home, Rules, Activity, Audiences, Creatives, Performance, Actions; the active tab advances by itself.

## §5 Your business in. Finished work out.
Sub "We build and run a marketing system around your business, using your tools, your data and your rules". Tabs "01 Ad testing" (selected), "02 Creator search", "03 Personalized email", "04 Q4 scale plan". Panel: "Put this week's creator ads to work." "Your business: 436 new ads in GridTable, channel access and your testing rules." "Your system: Prepare the ads, launch controlled tests and act on the results." "Finished work: Ads in testing. Low performers paused. Winners moved forward."

## §6 Stop renting your growth. Own the system.
Comparison table "What changes" / "Without VantageGrid Digital" / "With VantageGrid Digital": Ownership, Control, "03:00", Waste ("Wasted spend you hear about in next month's report." vs "12-14% avg cost savings on wasted media spend."), Team, Knowledge — verbatim rows as in the spec.

## §7 Real brands. Measured results.
Black section. Link "All customer stories". Stats "10+ Years on the ad platforms", "$500M+ Ad spend a year", "2,000+ Businesses trust VantageGrid Digital". Stories: SoftStep "536 creative assets in ten weeks"; Roaring Stag "+18.5% orders on 7% less ad spend"; TRYP "350+ creative assets in six weeks" — each "Read the story".

## §8 Powered by Marlin
"Make your data power your e-commerce." "vantagegriddigital.example is powered by Marlin, the decision engine behind 186 use cases across six industries. It..." Link "Explore Marlin"; animated dot globe on dark.

## §9 A 30-day path to production.
Link "See the deployment plan". Workstreams "DAYS 1 TO 7 — Align on outcomes", "DAYS 5 TO 16 — Build context" (card with connections and a spinner "SearchAds Connecting"), "DAYS 12 TO 26 — Iterate with your team", "DAYS 24 TO 30 — Launch into production"; closing "Four overlapping workstreams, agreed in your scope."

## §10 Team, procurement, apps, FAQ, CTA
- "A dedicated team, working next to yours." — "Our forward-deployed engineers", "Our marketing operators", "Your workflow owners".
- "Built to pass procurement. And to run inside it." — "Isolated environments", "SSO and role-based access", "Preview, then confirm", "Cloud or on-prem", "Reviews welcome".
- "Easy to start. Nothing to rebuild." — 19 app tiles marquee with "Pause the apps VantageGrid Digital connects to"; link "See all apps".
- FAQ "A few good questions. Clear answers." — six questions; only the first open: "VantageGrid Digital is an AI marketing platform that researches, creates, launches and improves your campaigns inside your rules. Every change to your ad accounts is previewed and confirmed first."
- CTA "Put your marketing to work. Your team makes the calls." / "Show us how your team works today. We'll show you what VantageGrid Digital takes off its plate first." / "Book a demo".

## §11 Footer
"Good judgment. Better marketing." Columns Platform (Platform, Use cases, Apps & integrations), Services (Creative Team, Growth Team, Custom deployment, Pricing), Company (About, Careers, Become a partner, News), Let's talk (Book a demo ↗, Sign in ↗, two social icons). "© 2026 VantageGrid Digital", "Powered by Marlin / Privacy / Terms".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | H1 second line grey→black | load | 1.3s, 1s delay | verified |
| 2 | Content fade/rise in viewport | scroll | .42s / .72s | verified |
| 3 | App tabs auto-advance | auto | fade .32s; interval JS | verified |
| 4 | Logo marquee | auto | not timed | verified |
| 5 | Pill header morphs to bar | scroll | .34s | verified |
| 6 | Marlin globe | load | not timed | verified |
| 7 | Connecting spinner | load | 1.4s linear | verified |
| 8 | Work tabs switching | auto/click | — | not verified |
| 9 | FAQ accordion | click | .315s | only #1 open |
| 10 | Loader, cookie banner, pop-up | — | — | absent |

## Responsive
Desktop observed only; collapse grids and the comparison table to stacked cards below 800px.

## What Does Not Exist
Prices, loader, cookie banner, pop-up, video, contact form.

## Build
One `index.html`, inline CSS/JS, IntersectionObserver reveals, tab auto-advance with pause, marquees with pause buttons, reduced-motion support.

## Verify
- Pill header becomes a full-width bar on scroll; tabs advance by themselves.
- Stats and comparison text verbatim; no prices; no external requests.
