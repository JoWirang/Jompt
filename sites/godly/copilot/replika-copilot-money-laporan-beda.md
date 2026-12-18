# Laporan Beda — ClearLedger Nine (gabungan No. 795)

Perbandingan antara situs asli (laporan inspeksi batch 119) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Konten ponsel hero | Siklus antar state budget ($2,272/$130 over ↔ $3,900/$8 under; 2 fixes ↔ 1 fix) | JS asli mensikluskan 2 state dengan timing fill: gambar garis 1,7 detik, tahan 5 detik, rewind 0,7 detik, ulang (§8A r1 Terverifikasi, fill) | Tidak |
| 2 | Homepage | Kartu personality | Auto-cycle Assistant → Zen → Bestie; hover ikon Zen mengganti kartu ke Zen | JS auto-cycle tiap 4 detik + hover ikon Zen menampilkan preview Zen (§8A r2 Terverifikasi, fill; hover switch tetap BELUM di §8A) | Tidak |
| 3 | Homepage | Tab core features | Tab berubah Investments → Net worth antar scroll | Tab Investments aktif + Net worth sebagai panel, auto-advance 6 detik dengan progress bar 6 detik linear; tab bisa diklik; pemicu TIMER otomatis, BUKAN scroll (§8A r3 Terverifikasi, fill) | Tidak |
| 4 | Homepage | Panel Subscriptions | Tab "Subscriptions" ada; isi panelnya tidak teramati di screenshot | Tab ditampilkan; panel berisi placeholder berlabel "Subscriptions panel — content not observed in the screenshot." (§11) | Tidak — isi panel tidak teramati, tidak dibuat-buat |
| 5 | Homepage | Hover ikon Zen | Kartu switch ke Zen (instant swap) | Preview Zen saat hover dibangun (§8A r4 BELUM; nilai terminal hover delay 120 ms tetap terminal-only) | Tidak |
| 6 | Homepage | Tile bank | Hover tile: highlight hijau pucat + tooltip nama ("Robinhood" terlihat) | Tile bank dibangun statis (Chase, Amex, Apple, Bank of America, Robinhood) tanpa efek hover (§8A r5 BELUM; highlight 0,24 detik + marquee bank 48 detik terminal-only) | Tidak |
| 7 | Homepage | Hover "What's new" | Latar pill abu | Dibangun tanpa perubahan hover (§8A r6 BELUM; transisi warna 0,16 detik terminal-only) | Tidak |
| 8 | Dispatch | Hover judul post | Underline; "Read the full post >" berubah biru | Dibangun tanpa perubahan hover (§8A r7 BELUM; text-decoration-color 0,3 detik terminal-only; halaman Dispatch tidak diinspeksi terminal) | Tidak |
| 9 | Homepage | Strip marquee privacy | Strip "PRIVACY<<<2026<<<clearledgernine.example<<<" terlihat, gerak tidak terukur | Dibangun STATIS (§8A r8 BELUM; strip-left/strip-right 40 detik terminal-only) | Tidak |
| 10 | Homepage | Kolom review | Parallax / fade di tepi tidak terverifikasi | Kartu review dibangun statis tanpa parallax (§8A r9 BELUM; testi-up/testi-down 40 detik terminal-only) | Tidak |
| 11 | Homepage | Hover "Log in" / "Get started" / pill "New" / tab "Net worth" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover (§8A r10 BELUM; aturan .btn:hover kontradiktif terminal-only) | Tidak |
| 12 | Homepage | Hero + header | "Your ClearLedger Nine finally has a ClearLedger Nine.", "The finance app that coordinates your spending, saving, and investing, and sets you up for what comes next.", "Apple Design Awards Finalist", "iPhone, Mac, iPad, and Web", "4.8 stars, 31,000+ ratings", "New Meet your ClearLedger Nine assistant >", "Log in", "Get started" | Dibangun apa adanya; mockup iPhone diganti mockup berlabel dengan teks yang sama | Tidak |
| 13 | Homepage | Category rings | Burger "$110 over", "$20 over", "$67 left", "$41 left", alpukat "$183 left" | Dibangun apa adanya | Tidak |
| 14 | Homepage | ClearLedger Nine assistant | Transactions, Instructions, Suggestions, Conversations, Context (teks lengkap §6/§7) | Dibangun apa adanya | Tidak |
| 15 | Homepage | Household | "Coming this fall", "Your household, one view.", "Join Zoe's household", "ACCEPT INVITE", "Assets $24,632.46", "Debt $3,692.41", kartu-kartu, "TOTAL SPENT $123.87", "TOTAL INCOME $43.12", "NET -$80.75", "WED, JUL 15", "Radio Bakery RESTAURANTS Z $31.91" | Dibangun apa adanya | Tidak |
| 16 | Homepage | "A few more things." | 9 kartu fitur ("Get your first budget based on your real spending." s.d. "Support from a real person, right in the app.") | Dibangun apa adanya | Tidak |
| 17 | Homepage | Privacy | "Privacy first.", "We never sell your financial data, train external AI models on it, or show you ads. You pay for ClearLedger Nine, that's our business model. Learn more.", "YOUR DATA IS", "Yours", "Encrypted at rest and in transit", "YOUR FINANCIAL DATA IS", "Not sold", "Not used for ads", "Not used to train external AI models" | Dibangun apa adanya (seksi biru gelap + strip statis) | Tidak |
| 18 | Homepage | Reviews + Press | "4.8 ★★★★★ from 31,000 ratings.", 5 kartu review (JUELLM, OD. P, SEDIMENTS, cfo, VICKIK4), "As featured in", "The New York Times", "TC", "THE VERGE", "Forbes", "nerdwallet" | Dibangun apa adanya; kartu review ke-4 tanpa nama (tidak teramati di laporan) | Tidak |
| 19 | Homepage | Pricing | "One simple plan.", toggle "Yearly" (terpilih) / "Monthly", "MOST POPULAR", "LIMITED TIME OFFER", "$9", "per month", "$109 billed yearly, instead of $119.", 5 baris INCLUDED/COMING THIS FALL | Dibangun apa adanya; harga yearly $109 (bukan $119) | Tidak |
| 20 | Homepage | Footer | Kolom Product/Company/Resources/Social, "© Copyright 2026 ClearLedger Nine, Inc.", "Apple Card is issued by Goldman Sachs Bank USA, Salt Lake City Branch.", "Your privacy choices", "California Privacy Notice", "Privacy Policy", "Terms" | Dibangun apa adanya; ikon media sosial diganti label teks | Tidak |
| 21 | Dispatch | Halaman kedua | "Dispatch", "Discover the latest updates and changes in our product.", board "WHAT WE'RE BUILDING" + dot hijau "LIVE" + 3 caption, 4 post Updates (NOV 03 2026, OCT 27 2026, OCT 08 2026, SEP 22 2026) | Dibangun sebagai view kedua di file yang sama (klik "What's new"); huruf split-flap diganti placeholder berlabel (tidak dikutip sebagai teks) | Tidak |
| 22 | Homepage | Cookie / pop-up | Tidak ada cookie banner atau modal yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Mockup iPhone, logo bank, logo press, dan ikon media sosial asli tidak bisa direplika — diganti placeholder/label teks.
- Panel Subscriptions (§11): isi panel tidak teramati di screenshot — tidak dibuat-buat; tab menampilkan placeholder berlabel.
- Huruf split-flap board "WHAT WE'RE BUILDING" (§12): sedang beracak saat screenshot dan tidak dikutip sebagai teks — diganti placeholder berlabel.
- Strip marquee privacy (§8A baris 8, BELUM): gerak tidak terukur — dibangun statis; nilai terminal 40 detik tetap terminal-only.
- Parallax review (§8A baris 9, BELUM): tidak terverifikasi — kartu review dibangun statis.
- Hover tile bank / "What's new" / judul post Dispatch (§8A baris 5–7, BELUM): dibangun tanpa perubahan hover sesuai keputusan parent; nilai terminal tetap terminal-only.
- Koreksi terminal (§11): CSS `/_astro/*.css` 404 dari host apex `clearledgernine.example`, hanya berhasil dari `clearledgernine.example` — dicatat di §11 spec dan prompt, tidak berpengaruh pada build (tanpa aset eksternal).
- Tidak ada cookie banner / pop-up (§12): tidak ada yang dibangun.
