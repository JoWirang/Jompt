# Laporan Beda — Verdant Market Two (replika vs situs asli)

- **URL:** https://verdantmarkettwo.example
- **JENIS SITUS:** Situs kafe/toko madeleine — Verdant Market Two, Chamberí, Madrid
- **Tanggal observasi:** 28 Nov 2026, ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998
- **Sumber:** laporan inspeksi DPS batch 67 (laporan-inspeksi-batch-67-dps.md) — bagian No. 535 — + replika-madie-es-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + tab CAFÉ sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Fotografi makanan full-bleed; kartu foto history; thumbnail item menu; foto catering kotak pink; grid Instagram 6 foto; peta jalan bernuansa burgundy | Semua foto/peta berupa placeholder berlabel [Foto …] / [Peta jalan Chamberí] | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (ivory, maroon, pink, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif/cursive | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Hero | Heading | "MADELEINES FRANCESAS. MAÑANAS DE MADRID." — dua baris pertama hollow/outline, baris ketiga solid krem; posisi persis pemisah baris tidak tercatat | Baris hollow: "MADELEINES FRANCESAS."; baris solid: "MAÑANAS DE MADRID." (2 baris, bukan 3 — pemisah baris tidak tercatat di laporan) | Tidak perlu diperbaiki — pemisah baris persis tidak tercatat | Low |
| 4 | Hero | Badge bundar | Badge "SIGUE BAJANDO · SIGUE BAJANDO · SIGUE BAJANDO ·" dengan panah bawah; rotasi TIDAK terkonfirmasi | Badge dibangun statis dengan teks melingkar SVG + panah bawah; tidak berputar | Tidak perlu diperbaiki — rotasi tidak terkonfirmasi di screenshot maupun kode | Low |
| 5 | Menu | Tab CAFÉ | Thumbnail minuman kolom kanan tampak sebagai kotak putih kosong di screenshot (masih loading saat capture) | Thumbnail kolom kanan berupa placeholder berlabel [Foto] seperti thumbnail lainnya — kondisi loading tidak direplika | Tidak perlu diperbaiki — kondisi loading bukan elemen desain | Low |
| 6 | Menu | Tab PARA LLEVAR | Isi tab tidak teramati | Tombol tab inert — tidak mengganti view | Tidak perlu diperbaiki — isi tab tidak teramati | Low |
| 7 | Instagram | Counter follower | Angka 1365 adalah live counter (animasi 1365 → 1432 selama 2000ms di kode — terminal-only) | Angka ditampilkan statis "1365" seperti terlihat di screenshot; animasi ke 1432 tidak dibangun | Tidak perlu diperbaiki — nilai akhir adalah target animasi di kode, bukan angka yang terlihat | Low |
| 8 | History | Paragraf | "Todo empieza con una receta francesa tradicional, transmitida de generación en generación. Una elaboraci" terpotong di tengah kata | Ditulis apa adanya — tidak dilengkapi | Tidak perlu diperbaiki | Low |
| 9 | Menu CAFÉ | Deskripsi | "EXPRESSO" dan "UBE MATCHA LATTE" terpotong di tepi viewport | Ditulis apa adanya — tidak dilengkapi | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: hamburger, logo script "Verdant Market Two", "ES" (pil krem) "EN" "FR"; hero "G ★★★★★ 4,9", heading, paragraf hero, "ENCUENTRA TU FAVORITA →", "SOBRE EL CAFÉ" (scroll ke history).
- History: "— NUESTRA HISTORIA —", "UNA TRADICIÓN" / "reinventada", paragraf-paragraf, "ARRÁSTRAME →", "01/04".
- Menu MADELEINES: "CLÁSICOS" 03 (VAINILLA, CHOCOLATE, MARMOLEADA) + "ESPECIALES" 11 (WHITE PISTACHO Best seller, ROSA, MATCHA Best seller, ARÁNDANOS, LIMÓN, COCO CON CARBÓN ACTIVO, CHAI, FRESA, NARANJA, MANGO, SPIRULINA AZUL tanpa deskripsi).
- Tab CAFÉ: "Nuestras" / "BEBIDAS", "CAFÉ DE ESPECIALIDAD" 04 (LATTE, CAPUCHINO, EXPRESSO), "BEBIDAS PREMIUM" 06 (COCO MATCHA, CHAI LATTE, UBE MATCHA LATTE).
- Catering: "DÍAS GRANDES, MÁS DULCES CON Verdant Market Two" + teks + "PEDIR AHORA →".
- Instagram: "— Verdant Market Two EN INSTAGRAM —", "MIRA QUÉ SE ESTÁ HORNEANDO ANTES QUE NADIE.", teks "Únete a las 1365 personas…", "@verdantmarkettwo.MADRID EN IG →", grid 6 foto.
- Kunjungan: "ENCUÉNTRANOS EN" / "Chamberí.", "C/ DE LOS ALMENDROS, 14" / "CHAMBERÍ, 28099 MADRID", "ABRIR EN MAPAS →", "HOLD CTRL + SCROLL TO ZOOM", tombol "+" "−" "⌖", HORARIO lengkap, "+34 600 000 149", "hello@verdantmarkettwo.example", "hello@verdantmarkettwo.example", "Instagram" "WhatsApp".
- Footer: logo script besar "Verdant Market Two", "© 2026 Verdant Market Two — TODOS LOS DERECHOS RESERVADOS", "PRIVACIDAD" "TÉRMINOS".
- TIDAK ADA harga di mana pun — build juga tanpa harga.
- Animasi §8A: scroll fade diterapkan (0,9 detik cubic-bezier(.2, .7, .3, 1), delay 80–320 ms); badge statis; hover hero, ganti tab, drag carousel, counter live ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi (tab CAFÉ tetap berfungsi sebagai view terpisah).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Rotasi badge bundar "SIGUE BAJANDO" (§8A baris 1) — tidak terkonfirmasi.
- Efek hover tombol hero (§8A baris 3).
- Transisi ganti tab menu (§8A baris 4) — tab dibangun sebagai view terpisah tanpa transisi.
- Drag carousel history (§8A baris 5) — drag tidak dites; kontrol "Previous card"/"Next card" inert.
- Counter live Instagram (§8A baris 6) — angka dibangun statis 1365.
- Deskripsi "SPIRULINA AZUL" (tidak terlihat di screenshot).
- Isi tab "PARA LLEVAR" (tidak teramati).
- Minuman premium di bawah fold tab CAFÉ selain yang tercatat di §9.
- Tujuan tautan "PEDIR AHORA →", "@verdantmarkettwo.MADRID EN IG →", "ABRIR EN MAPAS →", "ENCUENTRA TU FAVORITA →", "PRIVACIDAD", "TÉRMINOS", "Instagram", "WhatsApp", dan tautan bahasa "EN"/"FR" (tidak diklik).
- Fungsi kontrol zoom peta ("+", "−", "⌖").
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
