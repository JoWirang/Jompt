# Laporan Beda — Fieldnote Guild Two (gabungan No. 458, DPS #258)

Perbandingan antara situs asli (laporan inspeksi batch 52) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero fade-in on load | Headline/wordmark tidak ada segera setelah load, muncul setelah menunggu; sama pada reload — fade-in lambat; durasi tidak tercatat | Hero dimulai tak terlihat lalu memudar masuk secara lambat (durasi placeholder implementasi) | Tidak — durasi asli "tidak tercatat" |
| 2 | Homepage | Scroll reveal | Teks/gambar bagian sempat blank setelah scroll, lalu muncul pada pengamatan ulang; durasi tidak tercatat | Bagian memudar masuk saat masuk viewport (JS scroll observer) | Tidak — durasi asli "tidak tercatat" |
| 3 | Homepage | Hover invert "Make A Reservation" | Tombol putih menjadi hitam saat hover; label hover terbaca "Make A Reserva[terpotong]" | Hover mengubah tombol putih menjadi hitam secara langsung, tanpa transisi (bukan gerakan) | Tidak — sesuai status BELUM di §8A |
| 4 | Homepage | Hero | Foto ruang makan gelap full-bleed; "Fieldnote Guild Two" / "Argentinian Open-Fire Dining" / "by Chef Jack Godik" / "Make A Reservation" / "Head to Fierro Bar →" / panah bawah | Dibangun lengkap; foto diganti placeholder berlabel gelap | Tidak — gambar asli tidak tersedia |
| 5 | Homepage | Menu hamburger | Menu penuh: "MENU", "RESERVATIONS", "FIERRO", "PRIVATE EVENTS", "GIFT CARDS", "CONTACT", "FOLLOW US", "@fieldnoteguildtwo" | Overlay menu dibangun dengan kedelapan baris itu | Tidak |
| 6 | Homepage | Story / Menus / Fierro | "The Story of Fire & Flavour" + "At Fieldnote Guild Two" + 2 paragraf; "Menus at Fieldnote Guild Two" + 7 label menu; "Fierro" + paragraf bar | Ketiganya dibangun verbatim; foto diganti placeholder berlabel | Tidak |
| 7 | Homepage | What's On | "What's On at Fieldnote Guild Two"; paragraf berakhir "This space is for [terpotong]"; 4 label terlihat, sementara §3 laporan menyebut tiga kartu | Judul + "This space is for [terpotong]" + keempat label sebagai daftar | Tidak — kontradiksi jumlah kartu dicatat dua arah di spec §11 |
| 8 | Homepage | Stay in the know | "Stay in the know" / "SIGN UP" | Dibangun | Tidak |
| 9 | Homepage | Footer | Putih; jam buka + "1560 Bayview Avenue" + "647-348-9928" + tautan + "STAY UPDATED" / "Join our mailing list" / "Enter your email" / "SUBSCRIBE" + "© 2026 Fieldnote Guild Two Restaurant. All rights reserved." + legal + "Back to top" | Dibangun lengkap | Tidak |
| 10 | Homepage | OpenTable widget | Ada di halaman, tidak terlihat di tangkapan layar mana pun | Tidak dibangun | Tidak — hanya di spec §12 |
| 11 | Menus | Halaman kedua | Layar abu polos, logo "Fieldnote Guild Two" + "Reservations"; foto makanan separuh atas, separuh bawah abu polos; heading "Menus at Fieldnote Guild Two" tidak terlihat | Dibangun sebagai view kedua: abu, logo + "Reservations", placeholder foto separuh atas, separuh bawah abu polos, tanpa heading | Tidak — heading tidak terlihat di tangkapan layar |
| 12 | Semua | Cookie banner | Tidak ada yang terlihat | Tidak ada di build | Tidak |
| 13 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto ruang makan, foto makanan, foto bar, gambar garis gaucho: diganti placeholder berlabel; tidak ada gambar asli di build.
- Widget OpenTable: ada di halaman asli tetapi tidak terlihat di tangkapan layar — tidak dibangun, hanya di spec §12.
- Heading "Menus at Fieldnote Guild Two" di halaman Menus: tidak terlihat di tangkapan layar — tidak dibangun, hanya di spec §12.
- Paragraf "What's On": hanya akhirannya yang dikutip ("This space is for [terpotong]") — bagian sebelum itu tidak dilengkapi.
- Durasi fade-in hero dan scroll reveal: asli "tidak tercatat" — durasi di build adalah placeholder implementasi.
- Kontradiksi alamat (Bayview Avenue + 647 vs judul "London | ... in Soho") dan H1 satu baris vs dua baris di layar: dicatat dua arah di spec §11, tidak direkonsiliasi.
