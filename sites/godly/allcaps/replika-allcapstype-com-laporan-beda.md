# Laporan Beda — Lumen Craft One (gabungan No. 367)

Perbandingan antara situs asli (laporan inspeksi batch 34 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Lumen Craft One" kiri, "Typefaces / Trials / Licensing / Information" tengah, "Invert" dan "Cart (0)" kanan | Semua teks header tampil | Tidak |
| 2 | Homepage | Menu Typefaces | Hover membuka menu selebar penuh tiga kolom berisi setiap typeface; muncul instan tanpa slide/fade | Menu tampil saat hover (tanpa gerakan), berisi semua nama typeface yang tercatat | Tidak — menu instan, bukan animasi |
| 3 | Homepage | Cart | "Your cart is currently empty." | Teks tampil di bawah header | Tidak |
| 4 | Homepage | Hero | Foto sangat besar tanda salib hijau menyala bergaya apotek di malam hari; tanpa headline terpisah; pil merah muda "OUT NOW Cargotype" di kanan bawah | Blok hijau polos pengganti foto + pil "OUT NOW Cargotype" | Tidak — foto tidak direplika sebagai gambar |
| 5 | Homepage | Loading hero | Viewport pertama hampir seluruhnya putih kosong; foto baru muncul setelah scroll ke bawah lalu kembali ke atas (muat 1) atau setelah menunggu tambahan sekitar 10 detik (muat 2) | Hero tampil langsung sebagai blok hijau | Tidak — loading gambar lambat, bukan animasi; kecepatan load tidak direplika |
| 6 | Homepage | Grid spesimen | 12 spesimen, masing-masing nama + satu baris pendek | Ke-12 spesimen dengan nama dan baris verbatim | Tidak |
| 7 | Homepage | Harga | Tidak ada harga di homepage | Tidak ada harga di homepage build | Tidak |
| 8 | Homepage | Footer | "Newsletter", "Enter email for updates", "→", "Instagram", "Privacy policy", "hello@lumencraftone.example", "© 2026 Lumen Craft One", "©2026LumenCraft" | Semua teks footer tampil + kolom email (tidak diisi) | Tidak |
| 9 | Cargotype | Header halaman | "Lumen Craft One", "Cargotype", "new", "Documentation", "Overview", "Trial", "Buy" (pil magenta), "Invert", "Cart (0)" | Semua teks + pil "Buy" tampil | Tidak |
| 10 | Cargotype | Type tester | Spesimen besar bergaris hijau "Keep On Truckin!" (646px, "Font size 646px", "Line height 0.85", "Letter Spacing -0.02"), lalu 9 spesimen berikut + 2 paragraf panjang | Semua spesimen tampil; dua paragraf hanya awalannya persis seperti tercatat | Tidak — sisa paragraf tidak tercatat di laporan |
| 11 | Cargotype | Documentation | "Cargotype is no longer under construction, it is now in service. Inspired by contrasting Y2K aestheti…" (terpotong), "Read more →" | Teks terpotong tampil persis + "Read more →" | Tidak |
| 12 | Cargotype | Technical Information | "Design: Mads Bergen", "Design assistance: Jonas Brun, Jun Feng", "Classification: Geometric Display", daftar "OpenType Features:" (24 fitur), "Supported Languages:" | Semua tampil verbatim | Tidak |
| 13 | Cargotype | Harga | "Buy Cargotype Family", "280EUR", "380EUR", "Cargotype Open Family", "Cargotype Closed Family", "Cargotype Round Family", "Single Styles", "95EUR" (tiap single style), "Buying guide" | Open 280EUR, Closed 380EUR sesuai urutan tampil; Round Family tanpa harga; "Single Styles" 95EUR + "Buying guide" | Tidak — harga ketiga family tidak tercatat |
| 14 | Cargotype | Character Overview | "Cap height 722", "X-height 692", "Baseline 0", "Descender -250", "Character name A", "Unicode Decimal 65", "Unicode Hex 41", "HTML Entity (Hex) &#65;", 14 kategori karakter | Semua metrik + ke-14 nama kategori tampil; isi tiap kategori tidak dibangun | Tidak — isi kategori tidak tercatat di laporan |
| 15 | Cargotype | Gambar hero | Papan elektronik gelap, dimuat lambat (putih kosong dulu, terlihat setelah sekitar 4 detik) | Tidak ada gambar | Tidak — gambar tidak direplika |
| 16 | Cargotype | Video | Dua video ada di page code, pemutarannya tidak terlihat di area yang dilihat | Tidak ada video di build | Tidak — video tidak teramati, tidak dibangun |
| 17 | Semua | Cookie banner | Tidak ada yang terlihat pada tampilan mana pun | Tidak ada di build | Tidak |
| 18 | Semua | Audio | Tidak ada audio | Tidak ada elemen audio di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero (salib hijau) dan gambar hero Cargotype (papan elektronik gelap): tidak direplika sebagai gambar — diganti blok warna polos.
- Dua video Cargotype: pemutarannya tidak terlihat di area yang diamati — tidak dibangun, tidak ada durasi yang dicatat.
- Sisa dua paragraf panjang Cargotype: hanya awalannya yang tercatat di laporan — build menulis awalannya saja, tanpa melengkapi.
- Isi tiap kategori karakter (Uppercase, Lowercase, dst.): tidak tercatat — hanya nama kategorinya yang dibangun.
- Harga Round Family: hanya dua harga tercatat untuk tiga family — Round tampil tanpa harga.
- Nilai "Color:#000000" dari halaman Cargotype hanya ada di section INSPEKSI TERMINAL pada prompt.md, bukan di bagian deskriptif.
- Nilai CSS terminal (transisi .3s, dot-flashing .62s) tidak dipetakan ke baris §8A mana pun karena browser tidak melihat gerakan apa pun.
- Keadaan load lambat (viewport putih kosong sebelum hero muncul) tidak direplika sebagai animasi — itu loading gambar, bukan gerakan.
