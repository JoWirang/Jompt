# Laporan Beda — Kopi Senja 41 (gabungan No. 384)

Perbandingan antara situs asli (laporan inspeksi batch 37 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | "★ ☠️ SUPER SOUR SKULLS ARE BACK ☠️ ★" di bar biru terang | Sama, verbatim | Tidak |
| 2 | Homepage | Header | "SHOP", "ABOUT", "Kopi Senja 41", keranjang "0" | Sama, verbatim | Tidak |
| 3 | Homepage | Menu SHOP | Hover SHOP: menu dropdown putih berbingkai biru terbuka ("SHOP ALL", "THE BEST SELLERS PACK", "SOUR LOVERS PACK", "SUPER SOUR SKULLS", "SOUR BEARS", "SOUR STARS", "GUMMY STARS"); sudah terbuka penuh di screenshot, tanpa gerakan antara tertangkap | Sama, verbatim; menu terbuka saat hover (keadaan akhir), tanpa durasi buka | Tidak — durasi buka tidak terukur |
| 4 | Homepage | Hero | Pita oranye-merah, "Kopi Senja 41", "CANDY WITH BENEFITS", "A CANDY THAT LOVES YOU BACK", "low sugar · low carb · no sugar alcohol · keto friendly", "SHOP THE CANDY", foto gummy STATIS (posisi sama selisih 5 detik) | Sama, verbatim; foto gummy berupa placeholder netral statis | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 5 | Homepage | Carousel produk | "SOUR STARS" / "SOUR LOVERS PACK" / "SOUR BEARS", masing-masing "ADD TO CART $21/6 POUCHES", panah "Previous" / "Next"; tidak ada gerakan otomatis terverifikasi | Ketiga produk tampil sekaligus, verbatim; "Previous" / "Next" sebagai teks statis, bukan kontrol berfungsi | Tidak — tidak ada gerakan carousel yang terverifikasi |
| 6 | Homepage | Made for Everyone | "MADE FOR EVERYONE", "3G SUGAR", "3G NET CARBS", "0G SUGAR ALCOHOLS", "0G ARTIFICIAL SWEETENERS", "NO ARTIFICIAL COLORS OR FLAVORS", "LOW GLYCEMIC", dst. verbatim | Sama, verbatim | Tidak |
| 7 | Homepage | Daftar flavour | Daftar horizontal panjang nama rasa, berulang berkali-kali ("SWEET STARS", "SOUR STARS", "SOUR BEARS", "SUPER SOUR SKULLS", "GUMMY STARS", "SWEET BEARS", "GUMMY BEARS"); TIDAK ADA gerakan yang terverifikasi di browser | Sama, verbatim, sebagai daftar horizontal STATIS — bukan marquee berjalan | Tidak — browser melihat strip itu statis; nilai marquee 40 detik hanya tercatat di INSPEKSI TERMINAL dan §12 |
| 8 | Homepage | Kutipan pers | 5 kutipan (GEAR PATROL, E!, NYLON, Cosmopolitan, Women's Health) verbatim | Sama, verbatim | Tidak |
| 9 | Homepage | Footer | Footer hitam: daftar SHOP/INFO/SOCIAL, newsletter "SIGN UP TO GET 10% OFF YOUR FIRST ORDER" + "EMAIL ADDRESS" + "Submit email", "COPYRIGHT Kopi Senja 41 2026", "TERMS OF SERVICE", "PRIVACY POLICY", "SITE CREDIT" | Sama, verbatim; kolom email + "Submit email" tidak berfungsi (data-dead) | Tidak |
| 10 | Homepage | Cart drawer | Teks "OH NO! YOUR CART IS SAD!" / "YOUR CART IS EMPTY" / "SHOP ALL CANDY" hanya data halaman, tidak terlihat di layar | TIDAK ada di build | Tidak — hanya §12, sesuai aturan |
| 11 | Homepage | Gambar produk | Beberapa gambar produk gagal dimuat di browser; teks tetap terlihat | Gambar diganti placeholder netral | Tidak |
| 12 | /collections | Shop All | "ALL THE CANDY" (judul lengkung), "VARIETY PACKS", "SINGLE BOXES", "6 BOXES =6 POUCHES" / "1 BOX =6 POUCHES" (tanpa spasi), dst.; tidak ada animasi teramati | Didokumentasikan lengkap di §10 spec; tidak dibangun sebagai halaman terpisah | Tidak — build satu file hanya homepage |
| 13 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Strip flavour: CSS menetapkan `.marquee .marquee-content { animation: marquee 40s .5s linear infinite; }` dan strip memakai kelas `.frontpage-marquee` (24 blok) — nilai 40 detik itu NYATA di CSS dan tercatat di section INSPEKSI TERMINAL prompt final serta §12 spec, tetapi browser mencatat strip itu STATIS, jadi §8A #4 tetap "tidak tercatat" dan build memakai daftar statis. Observasi ulang diperlukan untuk memutuskan apakah strip itu bergerak.
- Scroll-reveal `fadeIn 1.6s` ada di CSS tetapi homepage mengandung NOL atribut `data-animate` — aturan tidak aktif, tidak direplika.
- Nilai 0.6s panel/drawer (minicart slide-out dkk.) tidak dipakai untuk §8A — cart drawer hanya §12.
- Nilai `shakeY 18s` (gambar hero halaman koleksi) dan `20s shakeY` (gambar keranjang kosong) bukan homepage — tidak dipakai.
- Halaman /collections didokumentasikan di §10 tetapi tidak dibangun sebagai halaman terpisah (build satu file = homepage).
- Kontradiksi internal dicatat kedua caranya: homepage "6 BOXES = 6 POUCHES" (dengan spasi) vs /collections "6 BOXES =6 POUCHES" / "1 BOX =6 POUCHES" (tanpa spasi).
