# PROMPT FINAL — Lumen Craft North (#687, Godly, batch 138)

Replika 1:1 situs Lumen Craft North (https://lumencraftnorth.example → https://lumencraftnorth.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-equals.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header putih STICKY: logo Lumen Craft North / tanda "=" di kiri; nav "Product", "Solutions", "Pricing", "Changelog", "Blog"; kanan tombol "Book a demo" dan "Get started".
- Hero: eyebrow "New" — "Agent Mode is here — Build a whole financial model in minutes"; H1 "What's after Excel?"; copy ringkasan spesifikasi §7; tombol "Start free" dan "Book a demo"; di bawah tombol "No credit card required" dan "Free 14-day trial"; visual hero panel berlabel screenshot spreadsheet/dashboard statis (bukan video).
- Social proof: "Trusted by data-driven teams everywhere" + 14 nama: "Retool", "Gusto", "Intercom", "Databricks", "Perplexity", "Ramp", "Notion", "PayJoy", "Vanta", "Weights & Biases", "Verkada", "Mercury", "Drata", "PagerDuty".
- "Why teams trust Lumen Craft North": "Lumen Craft North never trains on your data", "Lumen Craft North will never share your data with other AI tools", "SOC 2 Type II", "Private and secure", "Granular permissions", "Full audit log", "Your data stays yours. Period."
- "Build analyses, reports, and dashboards without code": "Meet the Lumen Craft North AI Agent", "Chat your way to answers", "Built-in charts and dashboards", "Connect to your sources", "Use any spreadsheet feature you know"; baris pendukung: "Ask any question, get an answer", "Build an entire model from one prompt", "Create beautiful charts and dashboards in seconds".
- "Deploy analyses at the speed of thought": copy ringkasan spesifikasi §5 (80+ sumber data, data live, akses satu klik).
- "Lumen Craft North is not a spreadsheet.": "Built-in dashboards", "Live data", "AI that writes the SQL".
- "Lumen Craft North is not an AI agent.": "Full spreadsheet control", "Formulas you can trust", "No black box".
- "Lumen Craft North is not a BI tool.": "No SQL required", "No waiting on data teams", "Answers in seconds, not days".
- "AI that writes the SQL": copy ringkasan spesifikasi §5.
- "Live data, always in sync": copy ringkasan spesifikasi §5.
- "Answers in seconds, not days": copy ringkasan spesifikasi §5.
- "Your whole team can build with AI": copy ringkasan spesifikasi §5.
- "AI you can trust": copy ringkasan spesifikasi §5.
- "Foundations for AI that's ready for finance": "SOC 2 Type II", "GDPR ready", "Private and secure", "Granular permissions", "Full audit log".
- "Testimonials" / "Loved by finance teams": SATU testimoni teratribusi — "The killer app for finance." dan "Lumen Craft North is the only spreadsheet I trust to be both powerful and easy to use." — "Peter Walker, Head of Insights at Carta". Kartu testimoni lain: PANEL CATATAN "quote text not verified" (nama/peran tidak terbaca — JANGAN karang kutipan/atribusi).
- CTA penutup: "Your next answer is one prompt away." + tombol "Start free" dan "Book a demo".
- Footer: 4 kolom (Product/Solutions/Resources/Company) + "© 2026 Lumen Craft North, Inc. All rights reserved." + badge "SOC 2", "GDPR ready" + "LinkedIn", "X", "YouTube" + wordmark besar "Lumen Craft North =".

## SUB-HALAMAN
- pricing.html: H1 "Pricing"; toggle "Monthly" / "Annual" (Annual dipilih); catatan "All plans billed annually" / "Pay annually"; paket: Essential "$24k/year" (AI spend "$250/mo", konektor "+$199/mo", "For teams getting started with AI-powered spreadsheets"), Business "$36k/year" (AI spend "$500/mo", konektor "+$699/mo", "For growing teams that need more power and control"), Enterprise "$60k/year" (AI spend "$1000/mo", konektor "Included", "For organizations that need security, scale, and support"); tombol "Get started", Enterprise "Talk to sales"; catatan "No credit card required". Harga ditulis apa adanya dengan "$" (tidak ada token "USD" di build).
- about.html: H1 "We're building the future of spreadsheets."; copy ringkasan spesifikasi §9; tombol "See open roles" dan "Get in touch"; panel berlabel foto tim; fakta "Founded 2021" dan "San Francisco, CA".
- blog.html, contact.html, careers.html: halaman Netlify 404 yang sama — H1 "Page not found"; copy "Looks like you've followed a broken link or entered a URL that doesn't exist on this site."; di bawah pembatas: "If this is your site, and you weren't expecting a 404 for this path, please visit Netlify's "page not found" support guide for troubleshooting tips." (tautan panduan tidak diklik). TIDAK ada header/navigasi/footer Lumen Craft North di ketiga halaman ini.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 6 <video> di HTML mentah TIDAK dibangun sebagai video — bangun panel berlabel untuk visual build (forecast/margin/funnel) di section build.
- JANGAN mengarang testimoni — hanya kutipan Peter Walker yang dibangun; kartu lain jadi panel catatan "quote text not verified".
- JANGAN membangun H1 di halaman yang tidak punya H1 live (semua 6 halaman punya H1 sesuai laporan).
- Level heading sub-section homepage tidak dipastikan di laporan (H2 vs H3) — gunakan H2 di build dan catat di laporan beda.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Build tab progress | build-tab-progress var(--build-tab-duration,7s) linear forwards ada di CSS | linear | terverifikasi |
| 3 | Chat item fade-in | chatItemFadeIn .25s ease-out both ada di CSS | ease-out | terverifikasi |
| 4 | Mockup shimmer/spark/working | mockup-claude-shimmer 2000ms linear infinite; spark/working .8s steps(8) infinite ada di CSS | linear; steps(8) | terverifikasi |
| 5 | Writeback animations | 5s cubic-bezier(.34,1.2,.64,1) .5s forwards (varian ease / cubic-bezier(.22,1,.36,1)) ada di CSS | cubic-bezier(.34,1.2,.64,1) | terverifikasi |
| 6 | Tombol / hover (transition) | transform .3s ease-in-out; opacity .2s ease-out; width/background-color .15s ease-out ada di CSS | ease-in-out; ease-out | terverifikasi |
| 7 | Header (sticky) | sticky/fixed ada di CSS (2× sticky, 3× position:fixed); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Video (6 <video> raw HTML) | 6 <video> di HTML mentah (autoplay muted playsinline; loop pada 3 kartu); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Loader/spinner | 0 elemen loader/spinner di HTML mentah; 0 "loader/spinner" di CSS | tidak tercatat | terverifikasi |
| 10 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraftnorth.example (redirect ke https://lumencraftnorth.example) — dicek terminal 28 Nov 2026, homepage 291,792 byte, CSS 1 file utama (main-6fd7163424.css, 124,034 karakter) + CSS widget Calendly pihak ketiga (2,461 karakter, tidak dipakai untuk nilai desain).
- Font: Unica77 (primer; woff2 Unica77LLWeb-Regular/Medium, Unica77LLTT-Regular), Aeonik Fono (woff2 AeonikFono-Regular), Serrif Condensed (woff2 SerrifCondensed-Regular); variabel lain: Anthropic Sans, Anthropic Serif, Inter, Lato, Hubspot.
- Warna token: #262626, #737373, #ededed, #e5e5e5, #fafafa, #8d8d8d, #d4d4d4, #0d9488, #616161, #a05468, #e6e8eb, #f7f6f2, #f5f5f5.
- H1 (HTML mentah): "What's after Excel?" — class `home__hero-h1`; aturan h1 dasar Serrif Condensed 110px / line-height 110px, berat 400, letter-spacing -.02em; aturan lain 80px dan 48px (media query). Cocok dengan observasi browser.
- Container: class `layout__container` (tanpa class max-w Tailwind); grid layout kustom.
- Durasi: build-tab-progress var(--build-tab-duration,7s) linear forwards; chatItemFadeIn .25s ease-out both; mockup-claude-shimmer 2000ms linear infinite; spark/working .8s steps(8) infinite; writeback* 5s .5s forwards; transition: text-decoration .1s ease-out, transform .3s ease-in-out, opacity .2s ease-out, transform .2s cubic-bezier(.22,1,.36,1), transform .2s ease, box-shadow .2s ease-in-out, width .15s ease-out, background-color .15s ease-out, opacity .1s ease-out.
- Keyframe: build-tab-progress, chatItemFadeIn, fadeIn, mockup-claude-shimmer, mockup-claude-spark, mockup-claude-working, writebackAnnotationFadeIn, writebackBorderFadeIn, writebackCardBorder, writebackColumnExpand, writebackConnectorFlow, writebackFieldPulse, writebackHeaderFadeIn, writebackTableBorder, writebackValueIn1–18.
- Easing tersering: ease (24×), cubic-bezier(.34,1.2,.64,1) (20×), ease-out (18×), ease-in-out (10×), cubic-bezier(.22,1,.36,1) (7×), cubic-bezier(.16,1,.3,1) (2×).
- Breakpoint: max-width 1100px (39×), 767px, 1280px, 1150px, 700px, 560px; min-width 1101px. Radius tersering: 8px, 12px, 6px. Ukuran teks tersering: 12px, 14px. prefers-reduced-motion: 4 aturan @lumencraftnorth.
- Elemen mentah: 6 <video> (3 build-video__media: forecast/margin/funnel mp4 — pertama autoplay muted playsinline; 3 build-card__media dengan loop), 0 <iframe>, 0 "loader/spinner" di CSS; sticky 2× dan position:fixed 3× di CSS.
- Yang BELUM TERAMATI: durasi H1 hero; level heading H2/H3 tiap sub-section; nama/peran testimoni selain Peter Walker; apakah baris logo adalah marquee; identitas tombol chat ungu di /pricing.
