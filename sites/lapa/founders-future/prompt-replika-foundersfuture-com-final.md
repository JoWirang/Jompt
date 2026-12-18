# KinetixOps 94 — Venture Capital Firm Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds editorial investment-firm sites 1:1: pale cream pages, very large bold black headlines, a floating white pill navigation, a horizontal portfolio-news carousel, a founder grid, a dark-teal closing CTA and a black footer.

## Goal
Rebuild KinetixOps 94 (https://kinetixops94.example), an early-stage and growth investment firm backing entrepreneurs who build technology companies, as one `index.html` for the English homepage. The Vision page is documented for reference only.

## Rules
1. Copy text verbatim, including cut-offs and odd spacing ("Applied AI : Transforming…"). Do not complete truncated text or names.
2. The Dataforge card exists twice with different text (initial view vs after "Next"); build both as seen and do not reconcile them.
3. Only the first carousel motion is verified; the "Next" / "Previous" buttons shift between the two observed card sets. Its duration is not recorded (the source sets speed in JS); the build uses a 0.6s transform with the source's dominant easing cubic-bezier(.455,.03,.515,.955) as a functional stand-in.
4. No cookie banner (its text is in "What Does Not Exist"), no loader, no audio, no video. Portfolio and founder photos are neutral labelled placeholders.
5. Colours (measured tokens): black #1c1c1e, cream #eae6db, white #ffffff, greys #8d8d8e / #d9d9d9, dark teal #013c4a, light blues #c8e2e1 / #e5fffe, dark green #235236, greens #7eb494 / #24d475, orange #f79009, pink #ee46bc, violet #947afa, red #f04438. Fonts: generic stacks only — a plain geometric bold sans for headlines and logo, a regular sans for body, small capitals for labels like "PORTFOLIO".
6. Write capitals literally; no `text-transform`.
7. All links and buttons other than the carousel arrows are inert.

---

# Replica Specification

## §1 Identity
KinetixOps 94 — investment firm (early-stage and growth). English UI ("EN" selector). Page title not recorded. Observed 28 Nov 2026, desktop 1919×998. (A plain fetch without the /en path returns a French homepage whose H1 reads "Investir dans les entrepreneurs qui façonnent les leaders technologiques de demain."; the build uses the English copy.)

## §2 Header
Floating white pill, fixed at the top: two-line, lower-case, bold logo "KinetixOps 94" on the left; links "Vision", "Expertise ⌄", "Team", "Portfolio", "Investor ⌄", "News"; selector "EN ⌄"; outlined pill "LP"; dark-teal pill "KinetixOps 94".

## §3 Hero
Pale cream background; very large bold black left-aligned headline on three lines: "Backing the entrepreneurs building tomorrow's technology leaders". Below it a horizontal portfolio-news carousel with round arrow buttons "Previous" / "Next".
Initial cards:
- "PORTFOLIO / Pulse | Northwind Health", "PULSE HEALTH", "Pulse and Northwind join forces to connect daily habits with what's happening inside the body.", "About ↗"
- "PORTFOLIO / LUMIÈRE.", "Lumière enters its next chapter with Capital Horizon joining as a new shareholder alongside KO Expansion.", "About ↗"
- "PORTFOLIO / THE ORBITAL FREIGHT COMPANY", "The Orbital Freight Company raises $450M in Series C to revolutionize space transportation.", "About ↗"
- fourth card cut off at the right edge: "PORTFOLIO / DATAFORGE", "Dataforge Inves… $350M in Singa… AI Adoption Acc…"
After one "Next":
- "PORTFOLIO / DATAFORGE", "Dataforge invests $250M in Singapore to accelerate AI Adoption Acc…"
- "PORTFOLIO / SIROCCO AI", "SIROCCO AI", "Sirocco AI raises €40m to build Europe's next defence leader."
- "PORTFOLIO / MARITEL", "Maritel raises $100M at a $5B valuation to scale autonomous ships."
"About ↗" links on the post-Next cards were not recorded — do not add them.

## §4 Intro
"AI KinetixOps 94 turning problems into global opportunities"; labels "Early-stage investors", "Growth stage", "Value creation".

## §5 Team grid
"Marc Delorme" — "Founder & Managing Partner"; "Nuno Ferraz" — "Senior Partner"; "Tarik Bensalem" — "Partner"; "Alexis de Montrel" — "Partner"; "Sylvain Morel" — "Partner"; "Benjamin Arnaud" — "Partner"; "Maxime Valette" — "Partner"; "Rémi" — "Senior Partner"; "Mona Kassar" — "Principal"; "Aurélien" — "Principal"; "Lucas" — "Principal"; "Camille" — "Principal"; "Sebastián" — "Principal"; "Anselme" — "Principal"; "Noé" — "Principal"; "Gaspard" — "Principal". (One cut-off row is not built.)

## §6 Our differentiation
"Our differentiation": "01 Deep operational expertise", "02 Strategic network", "03 Long-term partnerships" (body text unreadable — titles only).

## §7 Transatlantic
"A transatlantic investment platform" | "with teams in Paris and San Francisco, investing across Europe and North America." | logo strip "umo", "dataforge", "quandary", "RALLY", "Sirocco AI", "Pulse", "MARITEL", "rainleaf", "Yoru", "Applied Machine Insight" (last one cut at the right edge).

## §8 Closing CTA
Dark-teal band, pale text: "Partnering alongside KinetixOps 94 to create global businesses from day one." | buttons "Submit Deck" and "Learn more about us".

## §9 Footer
Black. Large logo "KinetixOps 94" | "KinetixOps 94 Capital Partners is a portfolio management company approved by the FMA under the number GP-20990021." | "Paris - San Francisco" | "Certified B". Links: "Vision", "Team", "News", "Early stage", "Growth", "Growth US", "Portfolio", "Value creation", "Insights", "Submit Deck", "Contact", "Legal information", "ESG", "Linkedin", "Dealbook", "English".

## §10 Vision page (reference)
Dark teal page, very large pale-mint headline "Today's entrepreneurs shape tomorrow's society." Body: "supporting a new generation of AI-first entrepreneurs and leaders driving major transformations. Backed by entrepreneurs, prominent European families, and institutional investors, the platform is one of the most active early-stage players in Europe." / "Driven by its expansion into the United States, KinetixOps 94 strengthened its shareholder base in 2025 with long-term partners including Mutuelle Atlas, the Marchand family, and the Atlantis Shipping Group." / "With over 160 investments, KinetixOps 94's portfolio includes companies such as Vigilo, Radiant Labs, Rainleaf, Sirocco AI, Almo, Ledgerline Bank, Dataforge, Quandary, and Pulse Health. Its strategy targets high-impact sectors — AI, fintech, SaaS, and health — with a clear ambition: to support the most ambitious entrepreneurs in the global deployment of breakthrough technologies." Headings: "About", "Entrepreneur & Investor:", "Marc Delorme", "An accompaniment", "At the service of the European ecosystem", "The values that guide our daily actions", tabs "Commitment" (selected), "Resilience", "Excellence", "Explore the perspectives of KinetixOps 94" with links "Hydrogen and Electrification: KinetixOps 94's Perspective on Decarbonization Opportunities", "Applied AI : Transforming industries through innovation", "Fintech & Insurtech : Redefining the future of financial services".

## §8A Motion Table
| # | Motion / element | Trigger / location | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Carousel slide — card row moves left, new cards enter from the right | click "Next", hero carousel | verified | not recorded (JS-driven) |
| 2 | Scroll reveal of sections below the hero | scroll | not observed | not recorded |
| 3 | Fixed white pill nav (position, not motion) | scroll | not observed | not recorded |
| 4 | Loader | load | not observed (none visible) | not recorded |

Source CSS: general transitions 300ms cubic-bezier(.455,.03,.515,.955) (most common), 200ms / 600ms same curve, 350ms cubic-bezier(.45,0,.55,1), 300/400/500ms ease-in-out; spinners only (800ms / 1s linear). Build: buttons use 300ms cubic-bezier(.455,.03,.515,.955); all motion off under `prefers-reduced-motion`.

## Responsive
Only desktop observed. Source: container calc(min(100%, 83rem) - 2.5rem); breakpoints 991 / 767 / 479px; common radius .5rem, 1rem, 999px; common sizes .875rem, 1rem, 2rem, 3.5rem. Build: under 991px the nav pill shows logo + "KinetixOps 94" only, team grid drops to 2–3 columns, footer links wrap.

## What Does Not Exist
Cookie banner (source text, not built: "By continuing to browse, you accept the use of cookies to improve the performance and functionality of this site." / "See options" / "Accept"), loader, prices, forms, readable differentiation body copy, completed truncated names, the Vision page as a built view, audio, video.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks, CSS-gradient photo placeholders, working Previous / Next carousel, no external requests.

## Verify
Headline exact; carousel shows the initial four cards and the post-Next three cards; both Dataforge texts kept; 16 team entries; differentiation titles only; footer legal line exact; no cookie banner; no external URLs.
