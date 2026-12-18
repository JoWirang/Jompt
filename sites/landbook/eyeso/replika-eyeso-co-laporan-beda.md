# Laporan Beda — Kestrel Works Collective (gabungan No. 753)

Perbandingan antara situs asli (laporan inspeksi batch 111) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Hitam, "Explore" / "Pricing" / "For brands" / "For artists" / "Kestrel Works Collective" / "beta" / "Join as Artist" / "Sign Up" / "Login"; tetap di atas saat scroll | Dibangun sticky di atas; "Pricing" membuka view pricing; tautan lain data-dead | Tidak |
| 2 | Homepage | Hero headline | "Empowering artists." / "Powering brands." bergantian, huruf muncul bertahap; tertangkap "Pow" di tengah reveal | Dibangun dengan JS ketik-hapus: ketik 75 ms/karakter, hapus 50 ms/karakter, jeda 1000 ms, mulai 500 ms, loop, tanpa kursor | Tidak — §8A r1 Terverifikasi, fill diterapkan |
| 3 | Homepage | Hero | Foto tangan meraih jeruk di atas lantai abu-abu + "0% commission during Beta" + "BY ZIQIAN LIU" / "BY KIMMO METSÄRANTA" | Foto diganti placeholder berlabel "[GAMBAR — tangan meraih jeruk di atas lantai abu-abu di bawah sinar matahari]"; teks dibangun apa adanya | Tidak |
| 4 | Homepage | Potret + misi | Potret oranye besar + "We're building a transparent marketplace that helps artists sell their best work and brands tell their story." + "At Kestrel Works Collective, we believe in the value of creation – and authentic art's role in value creation. That's why we're on a mission to connect talented artists with selective brands." | Dibangun apa adanya; potret diganti placeholder berlabel "[GAMBAR — potret oranye besar]" | Tidak |
| 5 | Homepage | Galeri | Area abu-abu gelap besar, kosong; gambar tidak ter-decode, tidak ada judul yang tertangkap | Dibangun sebagai area abu-abu gelap berlabel "[GAMBAR — area galeri; gambar tidak ter-decode …]"; isi galeri tidak dikarang | Tidak — §11 |
| 6 | Homepage | Footer | "Sign up for updates from Team Kestrel Works Collective" + "Your email" + "Send" + "GET INVOLVED" (Blog / Join as artist / Sign up to buy) + "FOLLOW US" (Facebook / Instagram / Twitter) | Dibangun apa adanya (form tidak mengirim ke mana-mana) | Tidak |
| 7 | Homepage | Gambar hero loading | Gelap / belum termuat di load pertama, lalu termuat | Placeholder statis; tidak ada efek loading | Tidak — §8A r2 BELUM, "tidak tercatat" |
| 8 | Homepage | Hover nav | Garis bawah tipis putih muncul di bawah "Explore" / "Pricing", tanpa gerak | Hover membangun underline; tanpa gerak | Tidak — §8A r4 BELUM, "tidak tercatat" |
| 9 | Homepage | Strip cookie | Strip hitam di bawah: "Notice" + teks cookie iubenda; tidak menutupi konten utama | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 10 | Pricing | Halaman /pricing-licensing | "PRICING AND LICENSING" + paragraf intro (terpotong) + "FLEXIBILITY AT YOUR FINGERTIPS" + "Market Freeze" / "Large" / "Original resolution @ 300 dpi" + paragraf buyout (terpotong) | Dibangun sebagai view terpisah di file yang sama; teks terpotong dikutip tanpa penanda "[terpotong]" di build | Tidak |
| 11 | Homepage | Jitter ketik acak | Typed.js memakai humanizer: ketik 75–112,5 ms, hapus 50–75 ms per karakter (ekspektasi siklus ≈7,6 detik, maks ≈9,75 detik) | Build memakai nilai nominal tetap (75 / 50 ms); jitter acak tidak direplika | Tidak — nilai nominal adalah fill §8A (6,5 detik/siklus) |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan potret oranye asli — diganti placeholder berlabel.
- Isi galeri (judul, nama karya, nama seniman) — tidak ada yang tertangkap karena gambar tidak ter-decode; tidak dikarang, hanya placeholder berlabel.
- Strip cookie hitam — tidak dibangun (banner cookie tidak pernah di build); teksnya hanya di §12 spec.
- Jitter acak per karakter pada efek ketik — build memakai timing nominal terukur (fill §8A r1).
- §8A 1/4 Terverifikasi (r1, fill diterapkan: 6,5 detik/siklus nominal); r2–r4 BELUM, durasi "tidak tercatat" — tidak ada stand-in yang tersisa.
