# Laporan Beda — Metrik Digital (gabungan No. 1059)

Perbandingan antara situs asli (laporan inspeksi batch 172) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Metrik Digital" / "Product ∨" / "Our why" / "About us" / "Contact" / "Demo" / "Log in" | Dibangun apa adanya; "Our why" membuka view halaman kedua, tautan lain mati (data-dead) | Tidak |
| 2 | Homepage | Hero | "Next level waste management" / "The Operating System that Enables Circularity" / paragraf pengantar / tombol "Get in touch!" | Dibangun apa adanya; tombol pil hitam (state load berikutnya, lihat No. 12) | Tidak |
| 3 | Homepage | Bentuk hero kanan | Bentuk besar hitam tak beraturan dengan grid titik-titik | Dibangun sebagai kotak berlabel (bukan gambar asli); tidak ada aset gambar yang diunduh | Tidak — gambar asli tidak tersedia di build |
| 4 | Homepage | Fitur | "Data-driven improvements", "Empowered tenants", "Flexible data collection" beserta paragraf masing-masing | Dibangun apa adanya | Tidak |
| 5 | Homepage | Segmen | "Commercial Real Estate" dan "Residential real estate" dengan "Discover how" | Dibangun apa adanya; "Discover how" mati (data-dead) | Tidak |
| 6 | Homepage | How it works | "Metrik Digital Insight", "Metrik Digital for Tenants", "Registration suite", "The Metrik Digital API" dengan deskripsi masing-masing (3 di antaranya terpotong di tepi screenshot) | Dibangun apa adanya; fragmen terpotong dibiarkan apa adanya tanpa marker | Tidak |
| 7 | Homepage | Studi kasus | "22 Bishopsgate: Data-led waste transformation in a London Skyscraper" / "Before Metrik Digital" / "57% sorting rate" / "After Metrik Digital" / "85% sorting rate" / "Read the case study" | Dibangun apa adanya; "Read the case study" mati (data-dead) | Tidak |
| 8 | Homepage | Klien | "Selected clients and partners" + 13 nama klien/partner | Dibangun apa adanya sebagai deretan teks | Tidak |
| 9 | Homepage | Benefits | Empat kelompok manfaat dengan paragraf masing-masing (beberapa terpotong di tepi screenshot) | Dibangun apa adanya; fragmen terpotong dibiarkan apa adanya tanpa marker | Tidak |
| 10 | Homepage | Kutipan + penutup | ""Metrik Digital is a game changer in how we work with and report waste."" / "- Energy & Sustainability Lead" / "Large UK Facility Manager" / "Data can change how you think about waste." / "Get in touch to understand how our data can help you reduce waste, meet reporting requirements and s" / "Contact us" | Dibangun apa adanya; "Contact us" mati (data-dead) | Tidak |
| 11 | Homepage | Newsletter + footer | "Newsletter" / "Your e-mail" / "Submit" / "By subscribing to our newsletter, you accept our" / "Privacy Policy." / footer lengkap ("Metrik Digital AS", "hello@metrikdigital.example", "Org.nr. 920 018 734", dst.) | Dibangun apa adanya; kolom e-mail tidak diisi, "Submit" dan tautan footer mati (data-dead) | Tidak |
| 12 | Homepage | Tombol "Get in touch!" | Tampak pucat di load 1, hitam di load berikutnya; penyebab hover tidak terisolasi (§8A baris 2 BELUM) | Dibangun sebagai tombol pil hitam (state load berikutnya); tidak ada efek hover yang dibangun | Tidak — kedua state dicatat di §11 spec/prompt; tidak ada klaim hover |
| 13 | Homepage | Strip cookie | Strip putih kecil di bawah halaman: "We use cookies on our website to give you the best possible experience." / "Learn more" / "I accept" | TIDAK dibangun (aturan: banner/panel cookie tidak pernah di build); teksnya dicatat di §12 spec/prompt | Tidak — sesuai aturan cookie |
| 14 | Homepage | Hover "Product ∨" | Tidak ada dropdown yang muncul (§8A baris 1 BELUM) | Tidak ada efek hover/dropdown yang dibangun | Tidak — §8A BELUM |
| 15 | Our why | Halaman kedua | "Our Why" / "The world's waste problem has never been bigger." / "2,240,000,000" (hanya itu yang tertangkap) | Dibangun sebagai view terpisah dengan tiga teks itu saja | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie (§12, non-covering): teksnya hanya dicatat di §12 spec/prompt; strip TIDAK dibangun sesuai aturan cookie.
- Tombol "Get in touch!" (§8A baris 2, BELUM, "tidak tercatat"): dua state (pucat di load 1, hitam di load berikutnya) dicatat di §11; penyebab hover tidak terisolasi, jadi tidak ada efek hover yang dibangun dan tidak ada durasi yang dipakai.
- Hover "Product ∨" (§8A baris 1, BELUM, "tidak tercatat"): tidak ada dropdown yang tertangkap, jadi tidak ada dropdown yang dibangun.
- Scroll (§8A baris 3, BELUM, "tidak tercatat"): scroll hanya mengubah viewport; tidak ada animasi yang dibangun.
- Isi halaman kedua "Our why" di luar tiga teks di §9 spec: tidak tertangkap di screenshot → tidak dibangun.
- Bentuk hero hitam dengan grid titik-titik: dibangun sebagai kotak berlabel, bukan gambar asli.
- Tidak ada stand-in durasi di build ini (§8A 0/3).
