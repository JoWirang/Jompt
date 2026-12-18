# Laporan Beda — Bramble & Oak Plus (gabungan No. 1125)

Perbandingan antara situs asli (laporan inspeksi batch 185) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Gambar hero kanan (§8A r1) | "SOUTH AMERICA" / "HOLY WATER" di load 1, gambar berbeda di load 2 (orang membaca buku biru, "LANZAROTE Islas Canarias", poster menara berwarna) — beda antar load | Menampilkan state load 2 (orang membaca buku biru + "LANZAROTE Islas Canarias" + poster menara berwarna) + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat"; terminal: gambar hero statis tunggal, jangan klaim rotasi |
| 2 | Homepage | Popup newsletter (§8A r2) | Tidak ada di satu screenshot load 2, muncul lagi di screenshot belakangan dalam load yang sama; menutupi kiri-bawah (judul Braking Bad tertutup) | TIDAK dibangun sama sekali; teks popup hanya dicatat di §12 spesifikasi/prompt + §11 | Tidak — §8A r2 BELUM; popup bukan cookie dan tidak pernah dibangun |
| 3 | Homepage | Hover "SHOP" (§8A r3) | Tidak ada perubahan yang terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "WORK" (§8A r4) | Tidak ada perubahan kecuali pointer di atas "WORK"; tidak ada dropdown | Dibangun tanpa efek hover dan tanpa dropdown + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Klik "WORK" (§8A r5) | Tidak ada navigasi dan tidak ada panel baru; grid produk yang sama tetap tampil | Link "WORK" data-dead (klik tidak bernavigasi); fade terminal-only 0,3 + 0,3 detik TIDAK dipakai karena observasi menunjukkan tidak ada perubahan yang terlihat + §11 | Tidak — §8A r5 BELUM, durasi "tidak tercatat" |
| 6 | Homepage | Ticker merah | "FRAIS D'EXPEDITIONS OFFERTS VERS LA FRANCE :)" berulang; instance kiri terpotong "ONS OFFERTS VERS LA FRANCE :)" di load 1 | Ticker berulang dengan animasi marquee 10 detik linear infinite (nilai terminal-only, bukan baris §8A) + §11 | Tidak — perilaku asli |
| 7 | Homepage | Klik "BRAKING BAD" | Outcome tidak diketahui; screenshot berikutnya tetap grid produk homepage, tanpa halaman produk | Kartu produk data-dead (klik tidak bernavigasi); tidak ada halaman produk yang dibangun + §11 | Tidak — tidak teramati |
| 8 | Homepage | Grid produk | "DOWNHILL MANOR 29,90€", "DOCTOR WHEN 29,90€ 40X30CM", "SAD MEN 29,90€ 40X30CM", "BRAKING BAD 29,90€", "GAME OF CROWNS 29,90€ 40X30CM" | Kelima produk dibangun dengan judul dan harga yang sama; poster digambarkan sebagai placeholder ilustrasi berwarna dalam bingkai kayu muda + §11 | Tidak |
| 9 | Homepage | Footer + delivery strip | TIDAK tertangkap di screenshot mana pun | Tidak dikutip, tidak dibangun + §11 | Tidak — tidak teramati |
| 10 | Homepage | Scroll / tombol End | Scroll nyaris tidak menggerakkan halaman; End tidak mencapai footer; reload akhir mempertahankan posisi scroll tengah grid | Halaman dibangun satu layar scroll normal; tidak ada footer untuk dicapai + §11 | Tidak — perilaku asli (halaman pendek) |
| 11 | Homepage | Header | Logo script "Bramble & Oak Plus"; "SHOP" (merah) "WORK"; "INFO, CONTACT" "CART" | Dibangun sama persis | Tidak |
| 12 | Homepage | Intro hero | "Hey ! Je m'appelle Bramble & Oak Plus, je suis un artiste et illustrateur français qui adore jouer avec les • couleurs. Voici ma collection d'affiches et mes peintures." | Dibangun verbatim + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar hero (r1, BELUM): beda antar load, terminal mengonfirmasi gambar hero statis tunggal tanpa rotasi — dibangun satu state tetap (load 2) + §11.
- Popup newsletter (r2, BELUM): muncul tanpa frame slide/fade; timer terminal-only 5 detik — popup TIDAK dibangun sama sekali; teks hanya di §12 + §11.
- Hover "SHOP"/"WORK" (r3/r4, BELUM): tidak ada perubahan — dibangun tanpa efek hover; terminal mengonfirmasi tidak ada class hover/transition untuk kedua link + §11.
- Klik "WORK" (r5, BELUM): tidak ada navigasi yang terlihat — dibangun data-dead; fade terminal-only 0,3 + 0,3 detik dan soleil animation library 1 detik tidak dipakai di build + §11.
- Klik "BRAKING BAD": outcome tidak diketahui — tidak ada halaman produk yang dibangun + §11.
- Footer dan delivery strip: tidak tertangkap — tidak dikutip, tidak dibangun + §11.
- Produk lain selain 5 yang dikutip: tidak tertangkap — tidak dikutip, tidak dibangun + §11.
- Poster asli tidak tersedia sebagai aset — poster dibangun sebagai placeholder ilustrasi berwarna dalam bingkai kayu muda dengan judul yang teramati + §11.
