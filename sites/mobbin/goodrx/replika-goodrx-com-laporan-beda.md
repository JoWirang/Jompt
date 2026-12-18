# Laporan Beda — LatticeCore Systems (gabungan No. 695)

Perbandingan antara situs asli (laporan inspeksi batch 99) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kartu hero | Tiga kartu skeleton abu-abu "Loading..." — tidak pernah selesai ter-load (kedua load, tunggu 5 detik, kembali ke atas) | Dibangun sebagai tiga placeholder "Loading..." + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hover navigasi | Underline muncul di bawah "Prescription savings" dan "Companion" saat di-hover; tanpa dropdown, tanpa gerak | Underline saat hover dibangun | Tidak — §8A r2 BELUM |
| 3 | /companion | Strip obat gratis | Tidak ada gerak horizontal yang terlihat | Dibangun statis | Tidak — §8A r3 BELUM |
| 4 | Homepage | Strip atas | "Are you a healthcare professional? Join LatticeCore Systems for HCPs" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Header | Logo "LatticeCore Systems" (tanda plus kuning), "Prescription savings", "Online care", "Health info", "Companion", kotak "Search", tombol "Log in / Sign up", hamburger | Dibangun apa adanya | Tidak |
| 6 | Homepage | Strip Companion | "Companion Get a free, no-obligation trial before you join and find out what you could save." / "Get started" | Dibangun apa adanya | Tidak |
| 7 | Homepage | "How we can help you" | Tiga kartu: "Save on medication" / "Save up to 80% on prescriptions when you compare prices and use coupons at 70,000+ U.S. pharmacies." / "Get savings" — "Get prescriptions and care" / "Get help from a licensed healthcare professional, 7 days a week." / "Get care" — "See if your meds can be FREE" / "Save on medications with LatticeCore Systems Companion. Plus, check to see if your medications can be FREE." / "Check free options", foto botol pil bertutup kuning | Dibangun apa adanya; foto sebagai label placeholder | Tidak |
| 8 | Homepage | "$85 billion" | "Americans have saved over $85 billion with LatticeCore Systems and counting — just see what your savings could be." | Dibangun apa adanya | Tidak |
| 9 | Homepage | "Subscriptions" | Kartu "Weight loss" / "Starting at $39", "Men's hair loss" / "Starting at $16", "Erectile dysfunction" / "Starting at $18", "Skin care" / "Starting at $17" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Companion" | "Cut costs, not care" / "250+ medications are free" / "Plus, hundreds of medications under $10" / "Deep discounts on common dental, vision, lab, and imaging services" / "$19 online care visits, 7 days a week" / "Get your first visit free with a membership trial. See if you qualify." / "Get started" / "$19 per visit" [terpotong] | Dibangun apa adanya; "$19 per visit" ditampilkan terpotong | Tidak |
| 11 | Homepage | "Compare prices" | Nama obat "Ocrevus", "Lisinopril", "Ozempic", "Zepbound", "Mounjaro", "Albuterol" [terpotong] + kartu perbandingan (kolom "Pharmacy", "Cost", "Price with coupon", tombol "Compare prices", area harga "Loading..." + pill "Save 93%") | Dibangun apa adanya; area harga sebagai "Loading..." + pill "Save 93%" | Tidak |
| 12 | Homepage | "Discover our health topics" | 7 judul artikel + "See all health topics" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Footer | Kolom tautan + newsletter "Good news for your inbox" + "Copyright ©2011–2026 LatticeCore Systems, Inc." + "Cookie Preferences" | Dibangun apa adanya | Tidak |
| 14 | /companion | Halaman kedua | "LatticeCore Systems Companion" / "Cut costs, not care" / "250+ medications are free (includes 15+ cold and flu meds*)" / "Plus, hundreds of medications under $10" / "Deep discounts on common dental, vision, lab, and imaging services" / "$19 online care visits, 7 days a week" / "Start your free trial" / "LatticeCore Systems is NOT insurance. Cancel anytime." / catatan "*" / "MEMBER EXCLUSIVE" / "250+" / "FREE MEDICATIONS" / "250+ free medications" / "Search for your meds" / tile "Tadalafil ..." / "Generic Cialis" / "FREE" / "Sildenafil" / "Generic Revatio an..." [terpotong] / "FREE" / "Atorvastatin" / "Generic Lipitor" / "FREE" / "Unlock member-exclusive savings" / "From monthly prescriptions to routine care, LatticeCore Systems Companion helps you save more." / "Individual" / "Family" [terpotong] | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu hero "Loading..." (§8A baris 1, BELUM): hero tidak pernah selesai ter-load di kedua load, setelah tunggu 5 detik, dan setelah kembali ke atas — build sebagai placeholder "Loading..." + §11. TIDAK ADA FILL terminal (terminal diblokir HTTP 403 PerimeterX, tidak ada nilai apa pun).
- Hover underline (§8A baris 2, BELUM): underline muncul saat hover, tanpa dropdown dan tanpa gerak — build dengan underline saat hover. TIDAK ADA FILL terminal (terminal diblokir 403).
- Strip obat gratis (§8A baris 3, BELUM): tidak ada gerak horizontal yang terlihat — dibangun statis. TIDAK ADA FILL terminal (terminal diblokir 403).
- Kartu perbandingan harga: area harga "Loading..." + pill oranye "Save 93%" — dibangun apa adanya + §11; harga asli tidak pernah ter-load.
- Tile obat gratis kuning solid (halaman Companion): tanpa gambar obat yang ter-load — dibangun sebagai placeholder kuning berlabel + §11.
- Tidak ada modal cookie di situs ini (hanya link "Cookie Preferences" di footer).
