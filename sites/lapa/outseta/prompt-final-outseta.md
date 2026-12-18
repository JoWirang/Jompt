# PROMPT FINAL — Bramble Labs 13 (#773, Lapa, batch 155)

Replika 1:1 homepage Bramble Labs 13 (https://bramblelabs13.example) + 5 sub-halaman, dari laporan inspeksi visual batch 155 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — testimoni dibangun sebagai panel "quote text not verified" dengan perusahaan/nama SAJA, TANPA teks quote.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs13.example — dicek terminal 28 Nov 2026, homepage 252.536 byte, CSS utama Webflow 190.156 byte (190.144 karakter) + assistant.css 266 byte. CSS Font Awesome + Phosphor (icon font) tidak di-download.
- Font: Inter Var, Fraunces, Chakra Petch, JetBrains Mono, Kaio, Permanent Marker.
- Warna token: #3898ec, #fafafa, #9b9b9b, #0073e6, #c8c8c8, #e2e2e2, #5d6c7b, #0082f3, #f9f906. Aksen pink #FD6E6E dan gelap #1E1E1E dari swatch homepage.
- Durasi & easing: keyframes hanya "spin" — animation .8s linear infinite spin; transition .2s/.3s/.4s; easing tersering ease-in-out 26×, cubic-bezier(.86,0,.07,1) 24×, cubic-bezier(.165,.84,.44,1) 8×. Ukuran teks tersering: 14px, 18px, 12px, 24px. Radius tersering: 3px, 2px, 4px, 50%, 30px. Breakpoint Webflow: 991 / 767 / 479px. prefers-reduced-motion: 0 aturan. position:sticky 3× di CSS.
- 0 &lt;video&gt; di HTML mentah; 1 iframe (Bramble Labs 13 Assistant, bramblelabs13.example); 0 "loader"; 0 "cookie" — konsisten dengan observasi browser.
- 1 H1 di HTML mentah ("Launch and Grow Your Membership"); observasi browser 1 H1; build memakai 1 H1.
- Folder /tmp/outseta-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks #1E1E1E, aksen pink #FD6E6E dan biru #0073e6. Font Fraunces untuk heading, Inter Var untuk body. Radius 3–4px. Header sticky.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Bramble Labs 13 homepage (bramblelabs13.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Sticky header: "Bramble Labs 13" logo; Products, Pricing, Templates, Blog, About, Contact; "Log in", "Get started".
- Hero: H1 "Launch and Grow Your Membership"; H2 "The all-in-one platform that helps you launch and grow your membership site"; copy "All-in-one membership software for SaaS & membership site founders" and "No credit card required. 7-day free trial."; buttons "Get started free" and "Start my free trial"; labelled product screenshot panel.
- "Trusted by founders everywhere" (H2) — logo strip: Hopper HQ, Dime, Niche Pursuits, Proppy, The Future, Zirtual, Infraspeak.
- Stats: "350+ founders", "$2.5M+ generated", "0% transaction fees", "$0 marketing spend", "$0 advertising spend".
- "Don't just take our word for it" (H2) — nine note panels, each with ONLY the text "Quote text not verified — the testimonial quote text was not built; only the company from the observation report is shown." (for the four recorded companies: founder at Hopper HQ, founder at Dime, founder at Niche Pursuits, founder at Proppy) or "Quote text not verified — the testimonial quote text was not built." with "Testimonial — name not recorded in the observation report" (for the other five). NEVER write quote texts.
- "All the tools you need to build and grow your membership business" (H2) — Sales Funnel ("Automate your sales funnel"), Billing ("Get paid, on time, every time"), Email Marketing ("Email marketing that just works"), CRM ("A CRM that actually helps you sell"), Helpdesk ("Support your customers, effortlessly"), Analytics ("Know what's working (and what's not)"), Integrations ("Connects with the tools you already use"), Pricing ("Pricing that pays for itself").
- "Pricing that pays for itself" — comparison table: Bramble Labs 13 at "$49/mo" against Memberstack and Stripe Billing, with "$0" rows for CRM, Billing, Email Marketing, Helpdesk, Analytics and Marketing and "$0" transaction fees. Competitor prices were not recorded — show "Not recorded" in those cells.
- "Styled to fit right in" (H2) — colour swatches "#FD6E6E" and "#1E1E1E".
- "Quit context switching" (H2) / "The all-in-one stack for $49/mo" (H2).
- "From the blog" — article cards: "The ultimate guide to membership site software", "How to Create a Subscription-Based Business", "Bramble Labs 13 vs Memberstack", "Bramble Labs 13 vs MemberPress", "Bramble Labs 13 vs Stripe Billing", "Bramble Labs 13 vs Shopify", "Bramble Labs 13 vs Wild Apricot", "Bramble Labs 13 vs WordPress Membership Plugins", "How to choose the best membership software for your business", "How to Start a Membership Site (and why you should)".
- "Get started today" (H2) — "7-day free trial" / "No credit card required" with a "Get started free" button.
- Footer: columns Product (Pricing, Templates, Features, Integrations, Changelog, Roadmap), Resources (Blog, Help Center, API Documentation, Community, Status, Support), Company (About, Contact, Careers, Press, Legal, Privacy Policy, Terms of Service), plus "Bramble Labs 13" social links (X, LinkedIn, YouTube) and "© 2025 Bramble Labs 13, Inc." / "All rights reserved".
- Bramble Labs 13 Assistant (fixed bottom right): pink circular button + teaser card "Ask about integrations, APIs, getting started, or anything in our docs. If your question isn't answered, you can always submit a support ticket." — built as a labelled panel, NOT a live iframe.
- NO cookie dialog, NO video anywhere.

SUB-PAGES:
- pricing.html — H1 "Pricing that pays for itself". H2s: "WHAT DOES Bramble Labs 13 DO?", "TESTIMONIALS", "FAQ", "Get started today". Monthly/Yearly toggle at top (not clicked): "Monthly $49/mo", "Yearly $39/mo" with "Save 20%"; "Enterprise $549/mo". Comparison panel: "Your old stack $202/mo $2,424/yr" versus "Bramble Labs 13 $49/mo $588/yr", "Save $1,836/yr". Plan copy: "Everything you need to launch and grow your membership business" and "No credit card required. 7-day free trial." Features: unlimited contacts, unlimited team members, unlimited products, unlimited email sends, unlimited helpdesk tickets, unlimited pages, unlimited forms, unlimited automations, unlimited integrations, unlimited API calls, unlimited webhooks, unlimited custom domains, unlimited SSL certificates, unlimited storage and unlimited bandwidth. Testimonials section: note panel only (no names recorded on this page). FAQ (8 questions, answers not recorded — each answer the note "Answer not recorded — collapsed during observation."): "What is Bramble Labs 13?", "How does the free trial work?", "Do you charge transaction fees?", "Can I cancel anytime?", "Do you offer refunds?", "What payment methods do you accept?", "Can I migrate from another platform?", "Do you offer discounts for non-profits?" "Get started today" CTA. Assistant panel present.
- about.html, contact.html, careers.html — IDENTICAL 404 pages: H1 "Shish kebab!", no H2s. Copy: "The page you're looking for doesn't exist." / "Email us (support(at)bramblelabs13.example) the URL of the page you were looking for and we'll get this fixed." / "Thanks for being a wonderful human!" A "Back to home" button at top left and a labelled panel for the shish kebab photograph. No header navigation, no footer. Assistant panel present.
- blog.html — H1 "Additional Guides" (the only level-1 heading in the page structure; no large H1 is visible at the top — the top of the page is the featured article). H2s: the ten guide titles + "Get started today". Header/nav as on the homepage; a "Search" field; category buttons "All", "Membership", "SaaS", "Billing", "Marketing", "Integrations", "Company", "News"; a large featured article ("The ultimate guide to membership site software", "Nov 26, 2025", "20 min read") with a labelled panel noting the featured image (656 × 369 px) and a 32 × 32 px avatar had not finished loading and the image area appeared blank; then an "Additional Guides" grid of article cards dated Nov 2025 ("Nov 25, 2025", "Nov 24, 2025", "Nov 21, 2025", "Nov 20, 2025" for the first four; "Nov 2025" for the rest); "Get started today" CTA and the standard footer. Assistant panel present.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b155-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Spin | animation spin .8s linear infinite ada di CSS | linear | terverifikasi |
| 4 | Tombol/hover | transition .2s/.3s/.4s ada di CSS | cubic-bezier(.86,0,.07,1) / ease-in-out | terverifikasi |
| 5 | Scroll fade-in | tidak ada animasi teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Loader | 0 "loader" di HTML mentah | tidak tercatat | terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |
| 9 | Iframe Assistant | 1 iframe di HTML mentah (Bramble Labs 13 Assistant, bramblelabs13.example) | tidak tercatat | terverifikasi |
| 10 | Gambar pending (blog) | gambar featured blog belum termuat saat sampling (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (8V/1B/1X); sel Durasi/Easing terisi: 11. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
