# Mintline — Strategic Consultancy Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds premium consultancy sites on a deep purple ground, with an iridescent hero ribbon, large light grotesque headings and a scroll-filled mission statement.

## Goal
Build a 1:1 replica of the Mintline homepage (mintline.example), a strategic management consultancy for investor relations and corporate strategy, plus the Privacy Policy as a second view in the same `index.html`.

## Rules
- Copy every text verbatim (English).
- The source shows a cookie box bottom right; it is NOT built. No other modal, sign-in or age gate.
- Fonts: a grotesque display sans (weights 500/600) for everything (generic stack).
- Colours: purple #250d61 (intro + hero), deep purple #1b0b44, light blue #72cdfb (the word "Strategy", case labels), #e4eaf6, #bfd3ee, lilac #9590ab (Mission start colour), pink #ed84ff, yellow #ffde00.
- H1 size clamp(8rem,5.83vw,16rem) at weight 600, line-height 1. Radius 3rem on cards and buttons.
- No video, no iframe. The hero ribbon is a source video; here it is an animated CSS/SVG ribbon on a 6s loop.

---

# Replica Specification

## §1 Identity
Mintline — "a strategic management consultancy, that provides bespoke, best-in-class advice to companies and their boards."

## §2 Intro
Plain purple (#250d61) full-screen intro with only a white diamond logo; it fades out (opacity .8s) to reveal the hero.

## §3 Header
Logo "Mintline" left, "Contact Us" outline button right. Sticky; after 100px of scroll it gets `backdrop-filter: blur(5px) brightness(.95)` and background rgba(149,144,171,.55).

## §4 Hero
H1 "Bridging Investor Relations with Corporate Strategy" ("Strategy" in light blue), sub "Don't just talk about enhancing your capital markets positioning – let us help you deliver it.", button "Read Our Case Studies ↗", a 90px circular "SCROLL DOWN" badge on the right (hover scale .9). An iridescent pink-blue ribbon flows across the hero.

## §5 Who We Are
Label "Who We Are" + "Mintline is a strategic management consultancy, that provides bespoke, best-in-class advice to companies and their boards."

## §6 Key Statistics
"10+ Years of experience", "500+ Clients Served", "80%+ Repeat Customers" side by side, already at final values.

## §7 Our Mission
Pinned large paragraph: "More than 20 years of combined experience in capital markets." The characters fill from lilac #9590ab to white/blue on scroll.

## §8 Our Case Studies
"Discover How We Helped Our Clients", case card "Fitpass / Movehub" — "Helping a Latin American unicorn successfully list on a major stock exchange".

## §9 Our Services
"Our bespoke services are designed to meet your unique needs." Rows: "Story" — "Crafting a compelling and coherent narrative that resonates with investors.", "Transaction", "Insight".

## §10 Meet The Team
Heading "Meet The Team".

## §11 Closing CTA
"Let's build something great together.", "Subscribe" with field "Enter Your Email", button "Get In Touch".

## §12 Footer
"WE WORK WITH SENIOR LEADERS, IN PARTNERSHIP AND IN CONFIDENCE.", links About Us, Leadership, Services, Case Studies, Publications, Careers; giant wide-tracked "Mintline" wordmark; "Copyright © 2024 Mintline", "Privacy Policy", "Cookie Policy", "Terms & Conditions", "Web Design Northport".

## §13 Privacy Policy view
Opened from the footer link: "Privacy Policy", "last updated on 24 May 2018", "Introduction", "This privacy policy governs how Mintline collects, uses, and discloses information collected from users (each, a "User") of the mintline.example website ("Site").", subheads "Client", "Subscriber", "Visitor", "Applicant", "Data you provide to us", "Data we collect automatically". A link returns home.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero ribbon loop | 6s infinite | linear | verified |
| 2 | Intro fade-out | .8s (opacity, visibility) | ease | unverified |
| 3 | Mission character fill | scrub .75, stagger .1s per char, from #9590ab | none | unverified |
| 4 | Statistics | static final values | none | unverified |
| 5 | Sticky header blur | toggles at 100px | none | unverified |
| 6 | Hover colour/fill/background | .3s | ease | unverified |
| 7 | SCROLL DOWN badge hover | .3s scale(.9) | ease | unverified |
| 8 | Hero title words | stagger .03s, yPercent -30 → 0 | ease | unverified |

## Responsive
Breakpoints 640/1024px. Below 640px the statistics stack, the badge hides, and the footer links form two columns.

## What Does Not Exist
Prices, testimonials, product shop, count-up animation, cookie box (not built), video, iframe.

## Build
One `index.html`, inline CSS/JS: intro fade, CSS ribbon, sticky header class on scroll, per-character mission fill bound to scroll, hash route `#/privacy`. Respect prefers-reduced-motion.

## Verify
- Intro then hero with H1 and SCROLL DOWN badge.
- Three statistics, mission fill, case study, services, CTA, footer.
- Privacy view reachable from the footer.
- No external requests, no media tags.
