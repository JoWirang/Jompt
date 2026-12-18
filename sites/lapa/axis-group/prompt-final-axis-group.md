# FINAL PROMPT — Lumen Craft 51 (#807, Batch 162)

Replicate the Lumen Craft 51 website (lumencraft51.example) as a static 6-page replica: index, pricing, about, blog, contact, careers. All copy must come from the visual inspection report. Do not invent copy. Where the report says something was not recorded, build a note panel saying so instead of inventing.

## DESIGN

- Dark text (#131313, #141414) on white / light grey (#f4f4f4), blue accent #0f5efe. Black #000.
- Fonts: ivyPrestoHeadline (serif display) for headings, ivyPrestoDisplay for display text, sfProDisplay (sans) for body. H1: font-headline, text-[42px] mobile / 96px desktop (lg:text-8xl), leading 1.25, color #131313, centered. Container max-width 1920px.
- No images: every visual is a labelled text panel, never an `<img>`. No video elements (0 in raw HTML). No inline `<script>`; external script src only.

## HEADER (all pages)

Logo "Lumen Craft 51". Navigation: "Services", "Testimonials", "Team", "Blog". Button: "Book a Call".

## HOMEPAGE

- H1: "Where Technology Meets Trust" (the word "Trust" in a gradient accent).
- Hero copy (summarised): Lumen Craft 51 is a partner helping technology companies with legal, tax, regulatory and operational support. Buttons: "Book a Call", "Explore Our Services". A chat-style panel with a team member is shown — the team member's name was not recorded, so build the panel without a name.
- H2s in order: "Servicing your industry", "How we work", "Stay compliant with industry regulations", "Got any questions?", "Real people, real results.", "What clients say about Lumen Craft 51", "Meet the team", "Resource & insights".
- Industry cards (5), each with "Explore": "Crypto & Digital Assets", "Artificial Intelligence", "Payment Services", "Investment Funds", "Gaming & Esports" (each with a labelled image panel).
- "How we work" — 4 steps: "Book a Discovery Call", "Get Matched with the Right Expert", "We Handle the Heavy Lifting", "Ongoing Support", plus a chat-style mock-up beside them.
- Compliance cards (5): "Corporate & Legal Services", "Tax & Accounting", "Regulatory Licensing & Compliance", "Banking & Payments", "Grants & Business Development".
- Stats under "Real people, real results.": "$1B+" — "Total Transaction Value"; "70+" — "Clients Served in the past year"; "$3.5M+" — "Grants Programs Administered"; "10+" — "Global Presence" / "Jurisdictions"; "$600M+" — "Client Portfolio Valuation"; "10+" — "Ecosystem Presence"; "Clients Backed by VCs with $10B+ AUM".
- Testimonials: names only — Daniel Klein, Sarah Mitchell, James Carter, Emily Rodriguez, Michael Chen, David Thompson — plus a note panel "quote text not verified". No testimonial text is built.
- Client logo strip (repeating): CryptoPay, BlockChain Ventures, FinTech Solutions, PayFlow, InvestHub, GameZone.
- Team (8 names, no roles recorded — names only): Nikita Khromov, Danil Cherepanov, Anastasia Sinyavina, Anastasiia Zhuk, Daniil Gorshkov, Artem Frolov, Daria Zhukova, Andrey Zobnin.
- Blog cards (5 titles): "Your 2026 EU AI Act Playbook: Risk Tiers, Deadlines & Fines", "The EU's New Rules for Non-EU Entities: What the December 2025 MiCA Update Means for Your Business", "Top 10 Fintech Jurisdictions: Where to Register Your Business in 2026", "Navigating Crypto Regulations: A 2026 Guide to Global Compliance", "Fintech's Growth Dilemma: How Regulatory Fragmentation Is Slowing Innovation".
- FAQ — questions only (no answer was opened during observation; add a note panel saying the answers were not recorded): "What services does Lumen Craft 51 offer?", "Which jurisdictions does Lumen Craft 51 operate in?", "How do I get started?", "How much does it cost?", "What is the typical timeline for getting licensed?"
- Footer: "Talk to us in less than 10 minutes", "Available from Monday-Friday, 7AM - 6PM CEST.", "You can also schedule a call", "Contact us on Telegram", "Where Technology Meets Trust", "Lumen Craft 51", "Services", "Connect", "© 2026 Lumen Craft 51. All rights reserved.", "Privacy Policy", "Terms of Service".

## SUB-PAGES

- **pricing / about / contact / careers — 404:** H1 "404", H2 "This page could not be found.", header only. Title: "Lumen Craft 51".
- **blog — live, no H1:** H2 "Blog", search "Search articles...", filters "All", "EU Regulation (Cybersecurity)", "EU Regulation (Crypto)", "Research & Structuring", "Offshore Regulation", "EU Regulation (AI)". First article (Sep 26, 2026): "Your 2026 EU AI Act Playbook: Risk Tiers, Deadlines & Fines". Five more articles dated Sep 19, Sep 12, Sep 5, Aug 29 and Aug 22, 2026 — titles not recorded; build them as dated entries with a note panel. Title: "Blog | Lumen Craft 51".

## NOT BUILT

No service prices (only the $ stats above). No cookie banner (none observed). No video/iframe. No roles for team members. No FAQ answers. No titles for blog articles 2–6.

## ANIMATION

Client logo strip: scroll-left 90s linear infinite. Title accent: gradient-pan 2s linear infinite alternate. FadeIn .2s ease-in. Bounce 1s infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite. Default transition .15s cubic-bezier(.4,0,.2,1). Duration classes 200/300/500/700. "How we work" section is sticky on scroll.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Strip logo klien (scroll-left) | animation 90s linear infinite scroll-left ada di CSS | linear | terverifikasi |
| 2 | Rotate-steps | animation 15s linear infinite rotate-steps ada di CSS | linear | terverifikasi |
| 3 | Aksen gradien judul (gradient-pan) | animation 2s linear infinite alternate gradient-pan ada di CSS | linear | terverifikasi |
| 4 | FadeIn | animation .2s ease-in fadeIn ada di CSS | ease-in | terverifikasi |
| 5 | Bounce / pulse | --animate-bounce: bounce 1s infinite; --animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1) infinite ada di CSS | cubic-bezier(.4,0,.6,1) | terverifikasi |
| 6 | Animasi dialog | keyframes dialog-content-in/out dan dialog-overlay-in/out ada di CSS; durasi pemakaian tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Transisi default | --default-transition-duration:.15s ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 8 | Kelas durasi Tailwind | duration-200/300/500/700 ada di CSS | tidak tercatat | terverifikasi |
| 9 | Scroll lengket "How we work" | scroll lengket di section (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Gambar kartu industri | 5 gambar sempat unavailable lalu 5 decoded, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A: 10 baris — 9V / 1B / 0X. Filled: 15/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Site: Next.js. Homepage 1,889,800 bytes. 1 CSS file, 72,012 characters. Downloaded 28 Nov 2026; nothing blocked.
- Fonts: ivyPrestoDisplay, ivyPrestoHeadline, sfProDisplay. H1: class font-headline, text-[42px] mobile / lg:text-8xl (96px), leading 1.25, color #131313, centered. Container max-w-[1920px].
- Duration classes in CSS: 200, 300, 500, 700.
- Animations: .2s ease-in fadeIn; 15s linear infinite rotate-steps; 2s linear infinite alternate gradient-pan; 90s linear infinite scroll-left; var(--animate-bounce); var(--animate-pulse).
- Keyframes: bounce, dialog-content-in/out, dialog-overlay-in/out, fadeIn, gradient-pan, pulse, rotate-steps, scroll-left.
- --animate-bounce: bounce 1s infinite. --animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1) infinite.
- Default transition duration .15s, timing cubic-bezier(.4,0,.2,1).
- Most frequent easings: ease (14×), ease-out (4×), ease-in-out (4×), cubic-bezier(.165,.84,.44,1) (3×).
- Breakpoints: 640 / 768 / 1024 / 1280 / 1536 px (40/48/64/80/96rem).
- Colors: #000, #fff, #131313, #0f5efe, #141414, #f4f4f4.
- Border radius: 9999px (4×), 8px (2×), 10px, 4px.
- prefers-reduced-motion: 1 rule.
- Raw HTML: 0 `<video>`, 0 iframe, 0 loader, 0 cookie.
- Raw H1 = browser H1 ("Where Technology Meets Trust").

## H1 COUNTS

1/1/1/0/1/1 (index/pricing/about/blog/contact/careers).
