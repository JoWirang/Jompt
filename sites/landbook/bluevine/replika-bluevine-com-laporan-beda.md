# Laporan Beda — Anchor Reserve (gabungan No. 775)

Perbandingan antara situs asli (laporan inspeksi batch 115) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | Bar mint "New! Anchor Reserve accounting, powered by Xero, is now built right into your business checking dashboard." + "Explore now>" | Dibangun statis apa adanya | Tidak |
| 2 | Homepage | Header | Logo "Anchor Reserve", navigasi "Business Checking", "Business Loans", "Accept Payments", "Solutions", "Resources", "Company", "Sign in", tombol "Open account" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Mega-menu (§8A r1) | Hover "Business Checking": menu putih besar muncul menutupi hero, menutup saat kursor menjauh; tanpa slide/fade tertangkap | Dibangun tampil instant saat hover (tanpa transisi, sesuai CSS .dropdown-menu + .show); isi menu dibangun apa adanya | Tidak — §8A r1 BELUM |
| 4 | Homepage | Hero | H1 "Banking beyond expectations.", sub-headline "Business banking built for you.", "Banking that keeps up with your business — so you can keep moving.", tombol "Get started", "No monthly fees", "Earn up to 3.3% APY", "4.7" "Excellent" "11,891 reviews on Trustpilot", lengkung lavender + ponsel + kartu debit | H1 dibangun sebagai "Banking beyond expectations." (bukan sub-headline); visual sebagai placeholder [GAMBAR …]; sisanya dibangun apa adanya | Tidak |
| 5 | Homepage | Hover Get started (§8A r2) | Tidak ada perubahan terlihat di kedua hover | Tombol dibangun statis tanpa perubahan hover yang terlihat; durasi tidak diklaim (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 6 | Homepage | Everything you need… | Lima item fitur + "Learn more" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Business checking… | Kartu "Business Checking" + kartu "Anchor Reserve accounting" + gambar dashboard | Kartu dibangun apa adanya; dashboard sebagai placeholder [GAMBAR dashboard akun] | Tidak |
| 8 | Homepage | Choose the right plan… | Tabel perbandingan Standard, Plus, Premier + tombol "Compare plans" | Nama ketiga plan + tombol dibangun; detail isi tabel tidak terlihat di screenshot, tidak dibangun | Tidak — §12 |
| 9 | Homepage | Financing… | Kartu "Line of credit" (sampai $300,000) + "Term loan" (sampai $250,000) | Dibangun apa adanya | Tidak |
| 10 | Homepage | Tools for getting paid, faster | Gambar pucat kiri, tiga poin kanan, tombol "Learn more" | Gambar sebagai placeholder [GAMBAR alat pembayaran]; teks + tombol dibangun apa adanya | Tidak |
| 11 | Homepage | Bank with confidence. | Tiga item: dukungan, keamanan, FDIC $3 juta | Dibangun apa adanya | Tidak |
| 12 | Homepage | Testimoni | Foto + kutipan Josh L. | Foto sebagai placeholder [GAMBAR foto pelanggan]; kutipan dibangun apa adanya | Tidak |
| 13 | Homepage | Trustpilot (§8A r3) | "Excellent", "Based on", "11,891 reviews", tiga kartu review (Crystal, Duncan, Mohammed — termasuk typo asli "acocunt") | Dibangun apa adanya, typo dipertahankan verbatim; tanpa gerak (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 14 | Homepage | Awards | "Best Business Checking Account" / "Best Small Business Checking" / "Best Overall Business Checking" | Dibangun apa adanya; tanpa gerak (§8A r3 BELUM) | Tidak |
| 15 | Homepage | CTA + footer | "Ready to get started?" + tombol "Open account"; footer navy + kolom link + disclosure | Dibangun apa adanya; disclosure terpotong di tepi screenshot ditulis sampai bagian terlihat | Tidak |
| 16 | /business-checking | Halaman kedua | "SMALL BUSINESS CHECKING ACCOUNT", "Business checking built for you.", 3.3% APY, FDIC $3 juta, BBB A+ rating, 4.7/5, dashboard Clover Consulting ($79,535.50; Anchor Reserve Checking $64,535.50; Payroll $10,000.00; Tax Savings $5,000.00; Bill Pay 8 payments $1,023.27) | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie putih kecil di bawah — TIDAK dibangun; banner cookie/privacy tidak pernah direplika di build; teksnya di §12 spec ("We use cookies and other trackers…" / "Cookies Settings" / "Accept Strictly Necessary" / "Accept All Cookies" / "X").
- Chat box "Questions about Anchor Reserve?" (homepage) dan "Questions about business checking?" (/business-checking) — TIDAK dibangun; chat widget hanya §12.
- Detail isi tabel perbandingan plan (Standard / Plus / Premier) — tidak ada detail yang terlihat di screenshot, tidak dibangun.
- Heading CTA scroll-reveal "Join the 1M+ businesses banking with confidence." — teks ini hanya dari class/JS terminal (fadeInUp 1s, js-on-scroll), tidak terlihat di screenshot observasi, tidak dibangun; nilai 1 detik tetap terminal-only (§8A r4 BELUM).
- Mega-menu (§8A r1, BELUM), hover Get started (§8A r2, BELUM), baris logo/review (§8A r3, BELUM), scroll (§8A r4, BELUM): semua "tidak tercatat" di §8A; nilai terminal (.dropdown-menu instant via .show; .btn-blue:hover .15s ease-in-out; fadeInUp 1s hanya heading CTA) hanya ada di section INSPEKSI TERMINAL prompt.
- KONTRADIKSI dicatat dua arah di §11: dua aturan `:hover:before` kontradiktif untuk underline nav (scaleX(1) + opacity:1 vs scale3d(0,1,.5) + opacity:0) — tidak direkonsiliasi.
- Koreksi H1: "Business banking built for you." adalah sub-headline, bukan H1; H1 asli "Banking beyond expectations." — build memakai H1 yang benar.
- Tidak ada stand-in di build situs ini.
