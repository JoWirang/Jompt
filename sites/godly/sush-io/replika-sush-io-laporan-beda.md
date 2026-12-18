# Laporan Beda — signalopscollective.example (gabungan No. 397)

Perbandingan antara situs asli (laporan inspeksi batch 40 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "signalopscollective.example", "2-min demo", "Features", "Integrations" (dropdown), "Pricing", "FAQs", "Log in", "Start free trial" | Sama, verbatim; dropdown terbuka saat hover, seketika, tanpa gerakan | Tidak |
| 2 | Homepage | Hero | "CHEAPEST STRIPE + QUICKBOOKS SYNC", headline dengan kata berputar Stripe/Etsy/Braintree, paragraf, 3 centang, 2 tombol, "Official Intuit App Partner / Listed on the QuickBooks App Store since 2014" | Sama, verbatim; kata berputar berganti via JavaScript setiap 3000ms — SIMULASI (nilai stand-in, bukan terukur; §8A tetap "tidak tercatat") | Tidak — interval diungkap di §11 spesifikasi dan di sini |
| 3 | Homepage | Kartu demo | Versi gelap (navy) saat load pertama, versi terang (putih) setelah reload; isi verbatim "$3,204.18 / −$68.22 / −$14.00" | Versi TERANG yang dibangun (tertangkap lengkap); varian gelap dicatat di §12 | Tidak |
| 4 | Homepage | Counter | "2,000+ businesses connected", "10+ years syncing books", "$7.40 flat — no per-transaction fees" (tampilan teks halaman sempat "0+") | Nilai akhir statis; count-up TIDAK dibangun | Tidak — count-up tidak tertangkap dan tidak ada durasinya di CSS |
| 5 | Homepage | SIMPLE, YET POWERFUL | "Everything you need to reconcile in minutes." + screenshot produk | Sama, verbatim; screenshot sebagai kotak placeholder | Tidak |
| 6 | Homepage | Save up to 80% | "signalopscollective.example $7.40/month", "Transaction Pro $29.99/month", "Synder $52/month", "Saasant $25/month" | Sama, verbatim (ejaan "Saasant" dipertahankan) | Tidak |
| 7 | Homepage | How It Works | 4 langkah verbatim | Sama, verbatim | Tidak |
| 8 | Homepage | Compare pricing | 5 kolom ($7.40 / $52 / $29.99 / $25 / $49); baris "Pay only for what you use" semua "No"; baris lain hanya labelnya yang tercatat | Sama; baris pertama "No" di kelima kolom; sel baris lain dibiarkan "—" (nilai tidak tertangkap) | Tidak — nilai tidak dikarang |
| 9 | Homepage | Still reconciling | 4 kartu ($7.40 / $52 / $29.99 / $25) + "$7.40/month billed annually. Try it free for 14 days — no card required." | Sama, verbatim (ejaan "SaasAnt" di bagian ini) | Tidak |
| 10 | Homepage | Testimoni | 4 testimoni verbatim (Ambar Q, Tom F, E. Miller, Tom B) | Sama, verbatim | Tidak |
| 11 | Homepage | Kalkulator | "100 transactions / month", "$62.50/month", "$750.00/year"; slider TIDAK digerakkan | Nilai default sebagai teks statis; TIDAK ada slider interaktif | Tidak — slider tidak diuji |
| 12 | Homepage | HOW signalopscollective.example WORKS | 3 kartu bernomor verbatim | Sama, verbatim | Tidak |
| 13 | Homepage | No risk / checklist | "Free for 14 days", "Cancel anytime", "No contracts"; checklist 9 item verbatim | Sama, verbatim | Tidak |
| 14 | Homepage | FAQ | 6 pertanyaan, tertutup; jawaban tidak dibuka; hanya pratinjau terpotong yang terlihat | 6 pertanyaan sebagai tombol tertutup yang tidak membuka apa pun; jawaban tidak dikarang | Tidak — jawaban BELUM TERAMATI |
| 15 | Homepage | CTA akhir | "Start syncing today. Your books will thank you." + "Join 2,000+ businesses …" + 2 tombol + "No credit card required" | Sama, verbatim | Tidak |
| 16 | Homepage | Footer | "signalopscollective.example", tagline, "Official Intuit App Partner", kolom Product / Company / Legal + "© 2026 signalopscollective.example — All rights reserved." / "Made for QuickBooks Online." | Sama, verbatim; tautan integrasi mengikuti pengelompokan §3 laporan (di bawah Product), tanpa kolom Integrations keempat yang menduplikasi | Tidak — lihat §12 spesifikasi |
| 17 | Homepage | Scroll | Tidak ada fade/slide/parallax saat scrolling | Tidak ada animasi scroll di build | Tidak |
| 18 | Integrasi Stripe | Halaman kedua | Teks verbatim lengkap (HOW IT WORKS, WHAT SYNCS, WHY signalopscollective.example, FAQS, dsb., dengan beberapa [cut off]) | Tidak dibangun sebagai halaman terpisah; dicatat di §10 spesifikasi | Tidak — build hanya homepage |
| 19 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kata headline berputar: pergantian kata digerakkan JS dan tidak ada durasi hold/transisi yang terukur dari observasi maupun CSS — build memakai interval stand-in 3000ms yang diungkap sebagai SIMULASI (§11 spesifikasi); §8A baris 1 tetap "tidak tercatat".
- Count-up counter: tidak tertangkap (screenshot pertama sudah nilai akhir) dan tidak ada durasinya di CSS (`data-count` saja, JS) — counter dibangun statis.
- Jawaban FAQ: tertutup dan tidak dibuka — BELUM TERAMATI, tidak ditulis; hanya pertanyaan + pratinjau terpotong yang tercatat di §5 spesifikasi.
- Nilai per kolom tabel "Compare pricing" untuk baris "No transaction fees", "QuickBooks integration", "Pay in your local currency", "24/7 support": tidak tertangkap di laporan — sel dibiarkan "—", tidak dikarang.
- Halaman kedua (integrasi Stripe + QuickBooks) tidak dibangun sebagai halaman terpisah (build satu file homepage); isinya dicatat di §10 spesifikasi.
- Nilai terminal di luar §8A (hero `fadeUp` 600ms delay 80–400ms, kartu demo `pop` 700ms + `floaty` 5000ms loop, SVG `dash` 1100ms loop, FAQ `max-height` 300ms, hover kartu 250/280ms) TIDAK dibangun sebagai animasi di build, karena tidak satu pun teramati di browser saat observasi; nilai-nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Varian gelap kartu demo (navy, pemuatan pertama) tidak dibangun — build memakai versi terang yang tertangkap lengkap.
- Ejaan ganda "Saasant" vs "SaasAnt" dipertahankan persis seperti di masing-masing bagian laporan.
