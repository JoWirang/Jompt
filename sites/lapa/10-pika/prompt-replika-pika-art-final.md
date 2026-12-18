# MetricFlow Craft — SaaS Landing Page for AI Creative Tools (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild the MetricFlow Craft site (metricflowcraft.example), a fictional AI creative tool for video, image and audio, exactly 1:1: layout, copy, numbers, colours, components, motion and behaviour, without adding, changing or "improving" anything.

## Goal
Build a self-contained replica with a dark homepage (`index.html`), a cream Pricing page and a minimal AI Video product page. All copy in English, verbatim. This replica is for learning and design reference only.

## Rules
- Copy text verbatim. Do not paraphrase, shorten, change capitalisation or punctuation. All-caps text stays all-caps.
- Do not fix typos. Do not change numbers, prices or dates: "$10" stays "$10", "2,005 credits" stays "2,005 credits", "October 28, 2026" stays as is.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges, eyebrow labels, tickers or arrows that are not in this spec.
- Keep the interaction model: the Monthly/Yearly toggle changes prices by −20%; the Fancy slider changes credits and price; the "FIND YOUR PLAN" calculator is interactive.
- Keep the page architecture: homepage + Pricing + one AI Video product page. Do not merge them into one long page.
- Do not move elements: "Last updated: October 28, 2026" sits on the Pricing page, not in the footer; the announcement card sits top right of the hero.
- Do not guess font weights. Do not freeze transient animations: "PRICING" ends as the full readable word.
- AI video/image outputs are copyrighted: use gradient panels with labels in the same mood.
- When a detail is unknown, choose the closest version and list it under What Does Not Exist; never invent.

---

# Replica Specification

## §1 Identity
MetricFlow Craft — metricflowcraft.example — SaaS landing page for AI creative tools (video, image, audio). Categories: Artificial Intelligence, Software, Design, SaaS, Creative, Social Media. Colours: multiple. Typeface: a wide extended display sans (use a generic stack). The real tool is a gated app; only the outside is replicated. Colours (visual estimates): homepage near-black #1A1A1A, hero text white #FFFFFF, nav pill dark grey #2A2A2A, white pills for "TRY MetricFlow Craft"/"TRY NOW", dark grey pill "SEE IT IN ACTION", Pricing page cream #F5EFE3 with black text #111111, metallic grey line #9A9A9A on the announcement card. Radius: full pills for nav and buttons.

## §2 Header
Floating dark grey pill nav, centred at the top (not a full-width bar): "AI Video" / "AI Image" / "AI Audio" (dropdowns, children not exposed) / "Pricing" (→ pricing page) / "Enterprise" / "Resources" / "Developers". Right: dark pill "Login" and white pill "Try MetricFlow Craft". Logo shape not recorded; use a plain text wordmark "MetricFlow Craft". The pill nav stays sticky while scrolling.

## §3 Homepage hero
Near-black background with a still photo (a woman with green feathers; render as a CSS gradient figure). Two text levels in white extended type: small, widely tracked "AI CREATIVE TOOLS" above giant "BUILT FOR CREATIVES". Right-aligned subhead: "Create anything your brain can imagine…" (only this much recorded). Bottom left: white pill "TRY MetricFlow Craft" + dark grey pill "SEE IT IN ACTION". Top right announcement card: "New Flowframes 2.0 — Real motion for your images" with a vertical metallic line and white pill "TRY NOW". A second delayed card "Try Seedline 2.5 on MetricFlow Craft" appears top right after about 5–10 s, stays fixed while scrolling and closes with its X.

## §4 Homepage sections
- "AN APP FOR EVERY IDEA" — subtext "Designed to be intuitive, not overwhelming." The headline auto-rotates through app names, e.g. "AN APP FOR PRODUCT SHOTS". The app preview card on the right is a blank white card with a play icon.
- "Where creativity goes to work".
- "MADE WITH MetricFlow Craft" — 14 community clips, each shown as a still tile labelled "Unable to play media." with an "Unmute" button. Controls "Pause workflow previews" and "Pause motion" exist (effect not observed).

## §5 Pricing — heading and toggle
Cream background. Giant black "PRICING" with a staggered letter reveal that ends on the full word. Line: "We're committed to bringing you the best price always in market." Toggle: Monthly / Yearly (Save 20%).

## §6 Pricing — four plan cards
- Free — $0 — "credit packs only" — "2 video · 2 image + audio in parallel" — "no watermark" — "no commercial license".
- Starter — $10/mo — "600 credits/month" — "60 credits/$1" — "2 video · 8 image + audio" — "commercial license".
- Creator — $35/mo — badge "Most popular" — "2,600 credits" — "74 credits/$1" — "8 video · 32 image + audio".
- Fancy — $95/mo — badge "Best value" — "8,550 credits" — "90 credits/$1" — "unlimited Vanta 3.0" — "unlimited parallel generations" — "priority queue" — "early access from $440/mo" — monthly slider 8.6k–79k credits, $95–$880.
Yearly prices after −20%: $8 / $28 / $76–$704. Free stays $0.

## §7 Pricing — calculator, Enterprise, tables, FAQ
- "FIND YOUR PLAN": use-case chips "Social content" / "Product ads" / "Short films" / "UGC ads" / "Product photos" / "YouTube" / "Storyboards" / "Exploring" (single choice); Videos/Images sliders with a model picker; checkbox "Leave room for extra takes" (+25%). Observed snapshot: 2,005 credits, recommends Creator $35/mo. Replica formula: videos × 122 credits + images × 7 credits; default 15 videos + 25 images = 2,005.
- "Enterprise" + "Custom" — model providers listed (use fictional names) — "dedicated support".
- "COMPARE PLANS" — yearly $8/$28/$76–$704 after −20%.
- "WHAT YOUR MONTHLY CREDITS MAKE" — "Seedline 2.5 720p 5s" = 122 credits; "Nano Pear 2" = 7 credits.
- "CREDIT PACKS" — $25–$1,000 for 1,500–66,000 credits.
- "ONE-TIME TOP UP" — slider, "60 credits per $1".
- FAQ with 11 questions (text not recorded) and the note "Last updated: October 28, 2026".

## §8 Footer
Columns Product / Developers / Company / Resources. Links: Video Apps, Image Apps, Audio Apps, MetricFlow Craft MCP, Chat App, iOS, Pricing, Enterprise, API Club, Enterprise API, Research, Blog, Experiments, Contact, Referral, Help, Support, Terms, Privacy, Cookies, DMCA. Social links exist. "©2026 MetricFlow Craft".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | "PRICING" staggered letter reveal | load | Letters appear in sequence; ends on the full word |
| 2 | Monthly/Yearly toggle | click | $10→$8, $35→$28, $95→$76; Free stays $0 |
| 3 | Fancy slider | drag | 8.6k–79k credits, $95–$880 (Yearly $76–$704), linear |
| 4 | "FIND YOUR PLAN" calculator | input | Estimate and recommended plan update |
| 5 | Delayed announcement card | load + scroll | Appears after ~5–10 s top right, fixed |
| 6 | Card dismiss | click X | Removed instantly |
| 7 | "AN APP FOR …" headline | auto | Rotates through app names |
| 8 | Sticky pill nav, sections enter view | scroll | No parallax or pinning |
| 9 | Hover "TRY MetricFlow Craft" | hover | No visible change |
| 10 | "Show AI Video menu" chevron | click | Nothing visibly changes |

## Responsive
Viewport size was not recorded and tablet/mobile layouts are unverified. Use a sensible stack: pill nav collapses, hero type scales with viewport width, plan cards go to one column under 800px.

## What Does Not Exist
No forms on homepage or pricing, no popups, modals or cookie banner, no language switcher, no dark/light toggle, no maps, 3D, audio or embedded players, no pagination or load more, no live prices. Unknown: logo, full hero subhead, dropdown contents, FAQ text, footer column mapping, card radius and spacing.

## Build
HTML + CSS + JS, self-contained, no external requests. Homepage with dark hero, gradient gallery stand-ins and footer; Pricing with toggle, four cards + Fancy slider, calculator, Enterprise, tables, credit packs, top-up slider, FAQ and the "Last updated" note; minimal AI Video page with the same header and footer. Login and signup are plain links; do not build the gated app. Respect prefers-reduced-motion.

## Verify
Compare replica and source side by side, section by section. Report differences as: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by impact: wrong architecture, type or interaction model; missing or invented elements; paraphrased copy or changed numbers; small details.
