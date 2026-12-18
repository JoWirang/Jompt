# SPESIFIKASI REPLIKA — Halcyon Co 80 (#754, Lapa, batch 151)

## 1. IDENTITAS
- Situs: Halcyon Co 80 — https://halcyonco80.example
- Nomor: #754 (fase 2 Lapa)
- Folder: `lapa/Halcyon Co 80/`
- Judul tab homepage: "Halcyon Co 80 — Superintelligence that manages your financial life."

## 2. RINGKASAN
Halcyon Co 80 adalah "superintelligence" yang mengelola kehidupan finansial. Homepage: header sticky, hero dengan preview aplikasi ("Good morning Sarah."), section "It works while you sleep.", kartu Think/Plan/Execute (teks kosong di screenshot), slider proyeksi kekayaan ("Future Net Worth $265M"), "See how Halcyon Co 80 thinks." (7 tab), FAQ 6 pertanyaan (jawaban tidak dibuka), closing CTA. TIDAK ADA harga. TIDAK ADA cookie dialog. Kelima sub-halaman 404 putih polos identik.

## 3. STRUKTUR NAVIGASI
- Header sticky (terverifikasi observasi): logo "Halcyon Co 80" kiri; nav "Halcyon Co 80", "How It Works", "Plans", "About", "FAQ"; tombol "Request an invitation" dan "Sign in". Link "Skip to main content" ada di teks halaman.
- Anomali setelah reload: satu screenshot sesaat setelah reload hanya menampilkan logo "Halcyon Co 80" di tengah tanpa nav/tombol; header lengkap terlihat sebelum reload.
- Halaman 404: tanpa header, footer, nav, atau konten situs lain; URL tetap, title tetap judul homepage.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #fff (18×), #f2f2f2 (tema), #4af (aksen biru, 4×), #6cf (2×), #02000d (teks gelap), #d1d5db (border).
- Font (terminal): ABC Diatype (Regular/Medium/Bold/Light) + Diatype Mono. File woff2: ABCDiatype_Regular-s.p.2o28ix25oi20z.woff2, ABCDiatype_Medium-s.p.09u9lemdbupuo.woff2, ABCDiatype_Light-s.p.1pkpdzq6thj8z.woff2, ABCDiatype_Bold-s.p.1_2ycburjm4-f.woff2.
- Ukuran teks tersering (terminal): 18px (16×), 16px (11×), 12px/14px (7×); H1 var(--font-size-display-hero) — 57.6px dan 64px tercatat di CSS. Radius tersering: 52px / 100px (13×), 50% (8×), 9999px (4×). Breakpoint: max-width 768px (16×), 480px (6×), 960px (3×); min-width 769 / 961 / 1024 / 1280 / 1600 px.
- prefers-reduced-motion: 3 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 + preview aplikasi + tombol "Request an invitation" / "See how it works".
2. "It works while you sleep."
3. "Live your best life, Halcyon Co 80 will take care of the rest." — kartu Think / Plan / Execute.
4. "Your wealth, on autopilot." — slider + visual ponsel proyeksi.
5. "Think beyond the horizon."
6. "Why Halcyon Co 80?"
7. "See how Halcyon Co 80 thinks." — 7 tab.
8. "Frequently asked questions" — 6 pertanyaan.
9. "Your next chapter begins today." + "Waitlist Referral Disclosure".

## 6. HARGA & STATISTIK
- TIDAK ADA harga. Tidak ada harga plan/langganan di homepage; halaman pricing sendiri 404.
- Angka dolar di halaman adalah jumlah portofolio/proyeksi ilustratif, BUKAN harga: "$2.8M of NVDA", "$1.4M of PLTR", "$850K of AAPL", "Future Net Worth $265M", "$12.5M in 15 years", "$20.2M in 20 years", "$41.6M in 25 years", "$42,000 of unused tax-loss harvesting potential".

## 7. DETAIL HOMEPAGE
- H1: "Superintelligence that manages your financial life."
- H2 (persis, urut): "It works while you sleep."; "Live your best life, Halcyon Co 80 will take care of the rest."; "Your wealth, on autopilot."; "Think beyond the horizon."; "Why Halcyon Co 80?"; "See how Halcyon Co 80 thinks."; "Frequently asked questions"; "Your next chapter begins today."
- Hero: preview aplikasi "Good morning Sarah." dan "Here's how your money is working for you."; update holdings preview ($2.8M NVDA, $1.4M PLTR, $850K AAPL). Intro: "Halcyon Co 80 is a superintelligence for your financial life. It watches your finances…" Tombol: "Request an invitation" dan "See how it works". "Request an invitation" juga muncul sebagai tombol pill gelap di atas area hero/aplikasi di beberapa screenshot.
- "It works while you sleep.": "Halcyon Co 80 doesn't just track your finances — it manages them." / "The first superintelligence that manages your financial life."
- "Live your best life…": "A quick glance at what Halcyon Co 80 does for you." Tiga kartu tampil sebagai kartu putih kosong di screenshot, hanya heading terlihat di bawahnya: "Think", "Plan", "Execute". Teks section: "Halcyon Co 80 can think, plan, and execute across your entire financial life."
- "Your wealth, on autopilot.": "What would you do if you had a million dollars to invest?" / "Slide to invest". Visual ponsel: "Future Net Worth $265M" / "PROJECTED IN 25 YEARS". Jumlah lain: "$12.5M in 15 years", "$20.2M in 20 years", "$41.6M in 25 years".
- "Think beyond the horizon.": "Wealth is not just a number. It's a way of life."
- "Why Halcyon Co 80?": "Every dollar you save goes towards your future." / "You are in control." / "You can see everything Halcyon Co 80 does, anytime, anywhere." / "Safe and secure".
- "See how Halcyon Co 80 thinks.": tab "Tax", "Investing", "Real estate", "Debt", "Cash flow", "Budgeting", "Planning". Contoh Tax: "You have $42,000 of unused tax-loss harvesting potential in your taxable accounts." Contoh real-estate: "Your rental property in Austin, TX is underperforming by 18%…"
- FAQ (pertanyaan saja; jawaban panjang, tidak dibuka): "How does Halcyon Co 80 actually work?", "How is Halcyon Co 80 different from a robo-advisor?", "How does Halcyon Co 80 use AI to manage my money?", "Is my money safe with Halcyon Co 80?", "What financial accounts can I connect?", "How does Halcyon Co 80 make money?"
- Closing: "Your next chapter begins today." — "Start building a future…" + tombol "Request an invitation". "Waitlist Referral Disclosure" tepat di bawah section ini.
- Loader: TIDAK ADA loader; dua screenshot pertama saat load awal putih kosong; konten terlihat setelah scroll. Itu dilaporkan sebagai tampilan kosong, bukan loader.
- Video: TIDAK ADA video/player/tombol play/pesan gagal. Visual berupa mock-up ponsel/aplikasi dan kartu gambar statis; beberapa kartu gambar besar tampil sebagai panel putih/abu kosong di screenshot meski heading dan teksnya ada.
- Cookie dialog: TIDAK ADA.
- Footer: heading/link "Legal", "Waitlist Referral Disclosure", "Privacy Policy", "Terms of Service", "Cookie Policy", "Securities Disclosure". Baris bawah: "Copyright © 2026 Halcyon Co 80 Technologies Group". Footer juga mengulang "Halcyon Co 80" sebagai wordmark besar dan CTA "Request an invitation" di section penutup di atasnya.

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

## 8. KOMPONEN & INTERAKSI
- Header sticky; tombol "Request an invitation" dan "Sign in" tidak di-klik saat observasi.
- FAQ: pertanyaan sebagai &lt;details&gt;; jawaban TIDAK dibangun (tidak dibuka saat observasi) — diganti catatan.
- Kartu Think/Plan/Execute: teks kosong di screenshot — dibangun sebagai kartu dengan heading + panel catatan.
- Video: TIDAK ADA (0 &lt;video&gt; di HTML mentah).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 putih polos identik, tanpa redirect. H1: "404". H2: "This page could not be found." Tanpa header, footer, nav, atau konten situs lain. URL tetap di address bar; title browser tetap "Halcyon Co 80 — Superintelligence that manages your financial life."

## 10. FOOTER
- Lihat §7: link Legal / Waitlist Referral Disclosure / Privacy Policy / Terms of Service / Cookie Policy / Securities Disclosure, "Copyright © 2026 Halcyon Co 80 Technologies Group", wordmark "Halcyon Co 80".

## 11. ALUR PENGGUNA
- Hero → It works while you sleep → Live your best life → Your wealth, on autopilot → Think beyond the horizon → Why Halcyon Co 80 → See how Halcyon Co 80 thinks → FAQ → Closing CTA → Footer.
- Semua sub-halaman → 404 polos yang sama.

## 12. YANG BELUM PASTI
- H1 di HTML mentah: "Superintelligence that manages your financial life." (class "hero-headline") — SAMA dengan observasi browser.
- 0 <video> di HTML mentah; 1 <iframe> hanya noscript Google Tag Manager (bukan konten).
- Dua screenshot pertama saat load awal putih kosong — dilaporkan sebagai tampilan kosong, bukan loader.
- Apakah ada animasi lain di hero — tidak terverifikasi dari screenshot diam.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 13.
