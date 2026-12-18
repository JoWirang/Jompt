# PROMPT FINAL — Halcyon Co 80 (#754, Lapa, batch 151)

Replika 1:1 homepage Halcyon Co 80 (https://halcyonco80.example) + 5 sub-halaman, dari laporan inspeksi visual batch 151 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — tidak ada testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco80.example — dicek terminal 28 Nov 2026, homepage 57.239 byte, CSS 4 file, total 83.409 karakter (Next.js).
- Font: ABC Diatype (Regular/Medium/Bold/Light) + Diatype Mono. File woff2: ABCDiatype_Regular-s.p.2o28ix25oi20z.woff2, ABCDiatype_Medium-s.p.09u9lemdbupuo.woff2, ABCDiatype_Light-s.p.1pkpdzq6thj8z.woff2, ABCDiatype_Bold-s.p.1_2ycburjm4-f.woff2.
- Warna token: #fff, #f2f2f2 (tema), #4af (aksen biru), #6cf, #02000d (teks), #d1d5db (border).
- Durasi & easing: transition .2s / .25s / .3s / .35s / .4s / .5s / .6s / .8s; fadeIn .3s, slideUp .3s, slideUpFadeIn .6s, cursorBlink .8s infinite, audioWave 1.2s–1.5s ease-in-out infinite, fillProgress 5s linear forwards, protoCursorPulse 1.8s ease-in-out infinite. Easing tersering: ease-in-out (12×), cubic-bezier(.4,0,.2,1) (5×).
- Breakpoint: max-width 768px / 480px / 960px; min-width 769 / 961 / 1024 / 1280 / 1600 px. Radius tersering: 52px / 100px (13×), 50% (8×), 9999px. prefers-reduced-motion: 3 aturan.
- H1 di HTML mentah: "Superintelligence that manages your financial life." (class "hero-headline", font-size var(--font-size-display-hero)) — SAMA dengan observasi browser.
- 0 <video> di HTML mentah; 1 <iframe> hanya noscript Google Tag Manager.
- Folder /tmp/autonomous-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar #f2f2f2, teks #02000d, aksen biru #4af/#6cf. Font ABC Diatype. Tombol pill radius 52px/100px. Header sticky. Kartu putih radius 24px.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halcyon Co 80 homepage (halcyonco80.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- "Skip to main content" link at the top.
- Sticky header: logo "Halcyon Co 80" left; nav links "Halcyon Co 80", "How It Works", "Plans", "About", "FAQ"; buttons "Request an invitation" (dark pill) and "Sign in".
- Hero: H1 "Superintelligence that manages your financial life."; app-preview panel with "Good morning Sarah.", "Here's how your money is working for you.", and the holdings update preview figures "$2.8M of NVDA, $1.4M of PLTR, and $850K of AAPL" as stat lines; intro "Halcyon Co 80 is a superintelligence for your financial life. It watches your finances…"; buttons "Request an invitation" and "See how it works".
- "It works while you sleep." (H2) with "Halcyon Co 80 doesn't just track your finances — it manages them." and "The first superintelligence that manages your financial life."
- "Live your best life, Halcyon Co 80 will take care of the rest." (H2) with "A quick glance at what Halcyon Co 80 does for you." and "Halcyon Co 80 can think, plan, and execute across your entire financial life." Three cards "Think", "Plan", "Execute" — each with a note panel stating the card text was blank in the screenshots and only the heading was visible.
- "Your wealth, on autopilot." (H2) with "What would you do if you had a million dollars to invest?" / "Slide to invest" and a dark phone visual: "Future Net Worth $265M", "PROJECTED IN 25 YEARS", "$12.5M in 15 years", "$20.2M in 20 years", "$41.6M in 25 years".
- "Think beyond the horizon." (H2) with "Wealth is not just a number. It's a way of life."
- "Why Halcyon Co 80?" (H2) with the 4 bullet lines from the spec.
- "See how Halcyon Co 80 thinks." (H2) with tabs "Tax | Investing | Real estate | Debt | Cash flow | Budgeting | Planning", Tax example "$42,000 of unused tax-loss harvesting potential in your taxable accounts.", Real-estate example "Your rental property in Austin, TX is underperforming by 18%…".
- "Frequently asked questions" (H2) with the 6 questions as &lt;details&gt;; each answer is the note "Answer was not expanded during the observation; not recorded." NEVER invent answers.
- Closing: "Your next chapter begins today." (H2), "Start building a future…", "Request an invitation" button, "Waitlist Referral Disclosure".
- Footer: large "Halcyon Co 80" wordmark, links Legal / Waitlist Referral Disclosure / Privacy Policy / Terms of Service / Cookie Policy / Securities Disclosure, "Copyright © 2026 Halcyon Co 80 Technologies Group".
- Dollar figures are illustrative portfolio/projected amounts, NOT prices — never label them as prices.

SUB-PAGES:
- pricing.html, about.html, blog.html, contact.html, careers.html — IDENTICAL plain white 404 pages: title "Halcyon Co 80 — Superintelligence that manages your financial life.", H1 "404", H2 "This page could not be found." No header, footer, nav or other site content.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b151-base" exactly once in style.css. FAQ uses &lt;details&gt; with max-height .4s cubic-bezier(.4,0,.2,1) transition. Header is sticky.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 / typewriter | animation .3s ease-in 1.1s forwards fadeInTypewriter ada di CSS | ease-in | terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Cursor blink | animation .8s infinite cursorBlink ada di CSS | tidak tercatat | terverifikasi |
| 4 | Audio wave | animation 1.2s–1.5s ease-in-out infinite audioWave1/2/3 ada di CSS | ease-in-out | terverifikasi |
| 5 | Progress fill | animation 5s linear forwards fillProgress ada di CSS | linear | terverifikasi |
| 6 | Tombol/hover | transition all .2s / opacity .3s ada di CSS | tidak tercatat | terverifikasi |
| 7 | FAQ accordion | transition max-height .3s / .4s / .5s cubic-bezier(.4,0,.2,1) ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 8 | Kartu gambar kosong | beberapa kartu gambar tampil kosong putih/abu di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Video | 0 <video> di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 13. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
