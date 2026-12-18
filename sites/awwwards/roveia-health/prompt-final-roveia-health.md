# Fieldnotes Studio — Health-Brand Growth Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, light agency sites with a floating pill header, pinned scroll-driven case studies and horizontal card carousels.

## Goal
Build a 1:1 replica of the Fieldnotes Studio site (fictional, https://fieldnotesstudio.example): a growth agency for health brands. One `index.html` with the home page and an in-page Blog view, plus a generic 404 view ("Page Not Found") for /pricing, /about, /contact, /careers. English copy verbatim.

## Rules
- Copy text verbatim. Client results and FAQ budget ranges are client figures, not service prices; never invent prices.
- Colours (visual estimates): white #FFFFFF, pale blue hero gradient #EAF2FB, bright blue #2563EB (buttons, highlight words, tags, "+" cursor), black #111111, mid grey #6B7280 body, dark charcoal #23272E (growth program panel), light grey #F3F4F6 cards.
- Type in words: large light geometric sans-serif headings; smaller grey sans-serif body. Generic font stacks only.
- Photos and 3D illustrations are labelled CSS placeholders. No `<video>`, no external resources, no cookie dialog.

---

# Replica Specification

## §1 Identity
Fieldnotes Studio — agency profile for health-brand growth; one long scroll-driven page plus a blog. Desktop 1919×998.

## §2 Header
Sticky floating white pill: wordmark "Fieldnotes Studio"; "Industries ⌄", "Our Work ⌄", "Resources ⌄", "About Us", "Partners ⌄"; black pill "Get Started →". No sign-in.

## §3 Hero
Pale blue gradient. Heading "The growth partner for Health Brands" ("Health Brands" in blue). Sub-copy: Fieldnotes Studio helps health brands scale growth through compliant full-funnel marketing. Small pill "Fieldnotes Studio — Webcraft #368". Large "73%" with "Avg CAC reduction" beside a rounded image panel with a blue "+" in the centre; two lines on compliant creative and growth to the right. Blue pill "Get Started". The hero image crossfades without clicks (a woman drinking a pink drink → a jar "Olivane Mediterranean Diet" in a sunny meadow). Partner/tool row: Adline, Searchly, Clipster, Pagecraft, Mailwise, Lifecycle.example, Flowmail, ComplyCheck.

## §4 Who We Work With
"01 Telehealth" (GLP-1, peptides, weight loss and related services, with compliant acquisition and retention); "02 Health CPG" (supplements, nutrition and functional products, with creative, paid media and lifecycle marketing); "03 Health Tech" (SaaS, devices and platforms, with positioning, demand generation and funnel work). Below: full-width dark rounded photo of a man skipping rope in a gym.

## §5 Trusted by (pinned)
"Trusted by brands shaping the next decade of health". Left list — Ember Health, Juniper Health, Solace, TrimLine, Sonder, Meridian Health, Wellora, Dr Hale, Greyfield — the highlighted entry changes on scroll while the background image and short description crossfade. Full-screen case cards with a big lowercase wordmark and blue pill "Read full case study ↗": Greyfield; Wellora ("2 months to breakeven on ads and 3x revenue growth and 80% cost reduction"); DrHale; TrimLine ("1,200+ Subscriptions"); Vervain Health.

## §6 What We Do
Horizontal card carousel with a horizontal scrollbar; the active card turns pale blue: "Paid Acquisition" (paid social, search, short-video and programmatic ads, with creative testing); "Creative Production" (compliant, high-converting static and video creative, UGC, ad and landing-page design); "Email & SMS" (lifecycle campaigns, flows, retention and list growth); "Landing Pages & CRO" (high-converting pages, testing and funnel optimisation); "Influencer Programs" (creator-led campaigns, UGC and partnerships). Each card has a 3D illustration placeholder.

## §7 3 Step Growth Program
"A 3 Step Growth Program" / "That turns attention into revenue." Dark charcoal rounded panel with floating 3D pill bottle, capsules, DNA helix and clipboard. "Step 1 — Internal Company Audit"; "Step 2 — Strategy and Planning"; "Step 3 — Let's Scale" (audit funnel, creative and compliance; tailored growth strategy; scale the winning campaigns).

## §8 Testimonials
"Hear from founders we've scaled" (second line blue). Scroll-driven horizontal carousel of tilted white cards with big blue quote marks. Wellora — "We thought CAC would be $250–$300… we're now seeing $130–$150. We became profitable by month two because of this CAC." — Lena, Wellora, Health & Wellness. DrHale — Jonah, Chief Executive Officer: rebuilt the whole growth motion, 5.6x ROAS, $1M+ generated, 2.5x ROAS, 2x conversion rate. Greyfield — 7x revenue growth from $100K ARR (final figure clipped; do not invent).

## §9 FAQ
"Answers to Popular Questions" — six collapsed questions with black circular arrow buttons: pricing tailored to brand, stage and scope; health brands including GLP-1, telehealth and supplements; creative produced in-house; typical client budget $3K–$2M/month; results usually within the first 30 days; a lean, senior-led team.

## §10 Closing and footer
"Where the next decade of health gets built" — "Let's build a compliant, scalable growth engine." — blue pill "Get Started →". Footer over a pale blue wave gradient: logo, LinkedIn, Instagram, X, "© 2026 Fieldnotes Studio. All Rights Reserved." Columns: "Industries: Telehealth, Health CPG, Health Tech"; "Site Map: Our Work, Blog, About Us, Careers"; "Secure: Privacy Policy, Terms of Service".

## §11 Blog view
"Growth Insights for Health Brands" — "How today's health brands are winning – marketing plays, acquisition strategies, and growth lessons". Featured article on a telehealth brand launching compounded peptides (tags "Peptides", "Pharma", 20 November 2026). Filter pills: "All articles" (selected), "Supplements", "Telehealth", "Peptides", "Med Spas", "Pharma", "Health Tech". Three-column grid of 27 article cards (tag, title, excerpt ending "…", "Read More →", date), dated 25 November 2026 back to 16 April 2026, e.g. "Peptide Marketing: Why You Should Start Before Launch" (3 Sep 2026), "Peptide Marketing Strategy: Why Your Ads Aren't the Real Problem" (19 Aug 2026), "46% of Americans Would Go Into Debt to Maintain Their Wellness Routines" (13 Aug 2026), "The $845 Billion Athleisure Opportunity: Why Functional Fashion Is Winning" (5 Aug 2026), "Wellness Real Estate Market: Why It's Growing to $1.8 Trillion by 2030" (27 Jul 2026). Titles naming real celebrities or brands are replaced with neutral stand-ins.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero image | Auto crossfade | Verified | interval not recorded; use 4 s |
| 2 | Scroll | Trusted-by list | Pinned; highlight and background change | Verified | 0.5 s |
| 3 | Scroll | Testimonials | Cards slide and tilt | Verified | — |
| 4 | Scroll/drag | What We Do | Horizontal carousel, active card pale blue | Verified | 0.2–0.5 s |
| 5 | Click | FAQ | Not opened | Not verified | — |

## Responsive
Desktop only observed. Collapse to one column under 900px.

## What Does Not Exist
No service prices, no cookie dialog, no loaded /pricing, /about, /contact, /careers pages, no sign-in.

## Build
One self-contained `index.html`, inline CSS/JS, labelled placeholders, `prefers-reduced-motion` support.

## Verify
Hero crossfades; pinned list highlights in turn; Blog view shows 27 cards and filter pills.
