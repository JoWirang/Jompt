# Laporan Beda — Clearway Co (gabungan No. 1035)

Perbandingan antara situs asli (laporan inspeksi batch 167) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner + header | "Run your company on Clearway Co · Encrypted, Swiss-based, yours →" \| "Download"; "Clearway Co" | Dibangun apa adanya; banner tidak membuka halaman Business (halaman eksternal, tidak dibangun) | Tidak |
| 2 | Homepage | Hero | "A safe haven" / "for digital" / "collaboration" + ilustrasi + "Watch Chat Introduction" | Dibangun apa adanya; ilustrasi sebagai placeholder berlabel [GAMBAR ...]; tombol video sebagai placeholder statis | Tidak |
| 3 | Homepage | Load pertama | Layar hitam penuh, halaman muncul setelah tunggu | Tidak dibangun — halaman langsung termuat penuh, tanpa animasi load-in (§8A r1 BELUM) | Tidak — §8A r1 BELUM |
| 4 | Homepage | Tiga keunggulan | "Private & Secure" / "Offline & Online" / "Work & Play" beserta deskripsinya | Dibangun apa adanya | Tidak |
| 5 | Homepage | Pill sticky | "WHAT" / "WHY" / "WHO" menempel di bawah layar saat scroll | Dibangun sebagai pill fixed di bawah layar, statis (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 6 | Homepage | Fitur | "discuss, organize, remember", "Private Chats", "Private Documents", "Private Databases", "Read more" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Privasi | "Enjoy true privacy" (1), "Never lose access" (2), "Trust, not believe" beserta sub-poinnya | Dibangun apa adanya | Tidak |
| 8 | Homepage | Editor blok | "Compose beautifully", mock editor "/Start to type...", "Aa Text", "Checkbox", ", no-code creation: Compose anything you can" (terpotong pill) | Dibangun apa adanya, fragmen terpotong dibiarkan apa adanya | Tidak |
| 9 | Homepage | Database | "Databases" / "Templates" / "Widgets"; "Computer pioneers": "Alan Kay", "Bill Atkinson", "Ted Nelson"; "Single objects, infinite possibilities"; tabel contoh | Dibangun apa adanya | Tidak |
| 10 | Homepage | Kecepatan + testimoni | "Think Fast" + tiga poin; lima kutipan + "Read all" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | "create your own piece of the web", "Download", "Subscribe to updates", "Clearway Co for Business", "Use Cases", "FAQ", "Community", "Blog", "Docs", "Testimonials", "GitHub"; footer bawah terpotong di screenshot | Dibangun bagian atas footer yang teramati; footer bawah tidak dibangun (tidak teramati); hover "Clearway Co for Business" menggelap instan tanpa gerak (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 12 | Homepage | Video hero | Tidak ada video yang diputar atau gerak yang tertangkap | Tombol video statis, tanpa video yang diputar (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 13 | Business (eksternal) | Halaman kedua | Clearway Co for Business di clearwayco.example, dibuka dari banner | TIDAK dibangun — halaman kedua eksternal (subdomain), teksnya didokumentasikan di §7 spec | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero dan gambar asli — dibangun sebagai placeholder berlabel [GAMBAR ...]; tombol "Watch Chat Introduction" sebagai placeholder video.
- Load layar hitam (§8A r1, BELUM): tanpa state tengah yang tertangkap — build menampilkan halaman langsung termuat penuh, tanpa animasi load-in.
- Pill "WHAT WHY WHO" (§8A r2, BELUM): sticky/fixed element — build menempelkannya statis di bawah layar.
- Hover footer (§8A r3, BELUM): colour swap tanpa gerak — build menggelapkan instan.
- Video hero (§8A r4, BELUM): tidak ada gerak yang tertangkap — build statis.
- Halaman Clearway Co for Business (§9): subdomain eksternal clearwayco.example — tidak dibangun.
- Kata aksen serif merah muda: observasi tidak mencatat kata mana persisnya yang berwarna merah muda/koral — di build, "for digital" diberi serif merah muda sebagai perkiraan; penempatan aksen ini tidak terverifikasi dari laporan.
- Tidak ada teks cookie/privacy yang terlihat di screenshot mana pun.
- Tidak ada stand-in di build situs ini.
