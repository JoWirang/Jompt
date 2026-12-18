# Final Prompt — Ridgeline 94 (#817)

Recreate the Ridgeline 94 website (https://ridgeline94.example originally ridgeline94.example which redirects to ridgeline94.example) as a static replica. Source: Lapa. Observed 28 Nov 2026 by live visual inspection plus terminal inspection of the raw HTML/CSS.

## Design

- Dominant white background (#fafafa / #fff), black text (#000 / #1c1c1c), orange accent #ff4000.
- Typography: "Bricolage Grotesque" for the H1 (weight 500, 58px, line-height 1.1em), "Cal Sans", "Geist", "Inter", "Kode Mono", "Fragment Mono". Body 13/14/16px; headings 24/26/32/34/36px; large text 42/44/50px. Wide letter-spacing on some headings. Radius 40px / 24px / 100%. Framer breakpoints 809 / 1199 / 1439.
- Single-column vertical flow, generous section spacing.

## Page structure (index.html)

- Header: "60-Second Fit Test" button, links "Pricing", "Security", "About", "Book a Call".
- Hero: subheading "The AI Operating System for Smart Manufacturing"; H1 "Your Factory's Next 10 Years of Productivity." Hero visual is a labelled panel (product-interface screenshot placeholder, NOT an image): "Eva [the Assistant]" with tiles "Operation", "Procurement", "Sales", "Production", "Fulfillment", "Quality Control", and a central black circular play button. The play button is NOT confirmed to play a video — build it as a labelled panel, not a video element.
- Stats: 21%+ Productivity Gains; 40-60% Reduction in Admin Time; 3-4 Weeks To Go Live; 50-100% ROI in Year One.
- "Meet Ridgeline 94" (H2): modules Sales, Procurement, Operations, Quality Control, Eva AI Assistant.
- "Conventional ERPs Are Slow, Complicated, and Expensive." — pinned section; edge-case cards appear one at a time on scroll: MES, WMS, ERP, QMS, Spreadsheets, Paper.
- "Ridgeline 94 isn't a tool. It's a new Operating System for your factory."
- "Why Ridgeline 94?" — comparison of Conventional ERP vs Ridgeline 94.
- "Every Ridgeline 94 Instance Includes" — six features, including AI-Native, Human-in-the-Loop, Unlimited History.
- "In 2 Weeks: Go from Spreadsheets to a Live Factory OS" — timeline (note panel: the lower part of this section appeared blank white during observation).
- "Product Roadmap" — columns Shipped, In Progress, Planned, On The Horizon.
- FAQ (H2 "FAQ"): six questions only — "How is Ridgeline 94 different from an ERP?", "How fast can we go live?", "What if we already have an ERP?", "Do we need to change how we work?", "How does pricing work?", "How does Ridgeline 94 handle security?" — answers were NOT opened during observation (would have required a click); build the questions with a note panel saying so.
- Testimonials: NAMES + ROLES ONLY — Adam H., Operations Manager; Michael H., Operations Manager; Sarah K., VP of Operations — each with a note panel "quote text not verified". NEVER write testimonial quote text.
- CTA (H2 "Ready to run the numbers?") + "Book a Call" button.
- Footer: "On Demand Factory OS," / "Delivered Overnight."; links "About us", "Pricing", "Security", "Privacy Policy"; "© 2026 Ridgeline 94 Operations Corp."; X and LinkedIn icons; AICPA SOC badge.

## Sub-pages

- pricing.html — H1 "Pricing & ROI". H2 "Ready to run the numbers?". Headings: "Your Workflows, Not Your Headcount", "The Sprint", "Pay for Value, Not Seats", "Built for Manufacturers, Not Enterprises", "ROI Calculator", "A Ridgeline 94 Instance Pays For Itself". No fixed prices shown; The Sprint is 100% refundable. Footer "© 2025 Ridgeline 94 Operations Corp." (different year from the homepage — build per page).
- about.html — H1 "Make every factory on Earth intelligent." H2s: "Radu Spineanu", "Mike Carroll", "Neil Nersesian", "Cristian Olarasu", "Join The Ridgeline 94 Team.", "Ready to run the numbers?". Team: Radu Spineanu (Founder & CEO), Mike Carroll (Chief Revenue Officer), Neil Nersesian (Head of Engineering), Cristian Olarasu (Head of Design). "$4B" appears in a PayPal biography — it is NOT a price; build it as-is as a biography figure.
- blog.html, contact.html, careers.html — each shows ONLY "404" and "Back to Homepage" plus the standard footer, NO H1/H2. Build exactly like that.

## H1 per page

index: "Your Factory's Next 10 Years of Productivity." pricing: "Pricing & ROI". about: "Make every factory on Earth intelligent." blog: none (404). contact: none (404). careers: none (404).

## Technical rules

- No `<video>`, no `<img>`, no inline `<script>` (external script src only). Videos and images are labelled panels / text placeholders.
- No cookie banner (none observed). No fixed prices anywhere.
- The raw HTML contains 28 `<video>` tags that never appeared in the browser page content — do NOT build them as video elements; the conflict is recorded in the spec.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Scroll fade-in / reveal section | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Section pinned edge-case (kartu MES/WMS/ERP/QMS/Spreadsheets/Paper) | scroll-driven (pinned) | tidak tercatat | terverifikasi |
| 3 | Transisi warna (CSS) | 0.4 detik | cubic-bezier(.44,0,.56,1) | terverifikasi |
| 4 | Video di HTML mentah (28 tag video) | autoplay, loop (terverifikasi di HTML mentah) | tidak tercatat | terverifikasi |
| 5 | Heading letter-spacing lebar saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Gambar homepage | 4 pending load pertama, lalu 0 unavailable | tidak tercatat | terverifikasi |
| 7 | Gambar hero About | persegi hitam lalu termuat (1 pending) | tidak tercatat | terverifikasi |
| 8 | Halaman pricing | kosong lalu termuat saat dibaca ulang | tidak tercatat | terverifikasi |
| 9 | Video hero (tombol play) | tidak terverifikasi | tidak tercatat | tidak terverifikasi |
| 10 | Loader | 0 elemen loader di HTML mentah | tidak tercatat | terverifikasi |

§8A: 7V / 2B / 1X — filled 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Homepage: 793,048 byte (curl 200). 0 external CSS — 5 inline `<style>` blocks, 228,405 characters.
- 3 `<h1>` in the raw HTML, identical text "Your Factory's Next 10 Years of Productivity." (responsive variants). H1: Bricolage Grotesque 500, 58px, line-height 1.1em.
- 28 `<video>` tags in the raw HTML (Framer, autoplay muted loop playsinline, with posters; 56 `<source>` elements) and 1 `<iframe>` — NONE of them listed in the browser page content. Conflict recorded in the spec; not built as video.
- 0 "cookie", 0 "loader", 0 "USD" in the raw HTML.
- Fonts: Bricolage Grotesque, Cal Sans, Geist, Inter, Kode Mono, Fragment Mono.
- Colors: #000 (46×), #1c1c1c, #fafafa, #ff4000 (accent, 7×), #fff.
- Animations: NO keyframes at all in the CSS. One transition: `color .4s cubic-bezier(.44,0,.56,1)`. Easing tokens: cubic-bezier(.44,0,.56,1) 2×, ease 1×.
- Font sizes: body 13/14/16px; headings 36/34/32/26/24px; large 50/44/42px. Radius: 40px, 100%, 24px. Breakpoints: 809/1199/1439. prefers-reduced-motion: 0 rules.
