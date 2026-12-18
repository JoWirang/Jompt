# Laporan Beda — Kestrel Works East Day (replika vs situs asli)

- **URL:** https://kestrelworkseast.example
- **JENIS SITUS:** Situs perusahaan produsen Kestrel Works East susu Kestrel Works East (ProFerm™)
- **Tanggal observasi:** 27 Nov 2026, 15:29–15:30 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 13 (laporan-inspeksi-batch-13-dps.md) — bagian Site 4 (No. 264) — + replika-perfectday-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view ProFerm sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (pink pucat, krem, kuning-hijau pucat, navy gelap, merah — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero carousel | Slide 2 dengan foto cupcakes dan slide 3 dengan foto ice-cream cone di latar merah | Slide 2–3 berupa panel merah polos dengan teks saja (tanpa foto) — tidak ada gambar yang dikarang | Ganti panel polos dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Hero carousel | Pergantian slide horizontal slide / fade | Pergantian instan antar slide (display block/none) + autoplay interval JS — efek geser/fade belum diterapkan di build, meskipun durasi/easing kini terukur dari CSS (slideIn 2.4s, gambar 0.8s, caption 0.7s) | Ukur efek pergantian di situs asli bila memungkinkan, lalu terapkan | Low |
| 4 | Homepage | Header | Logo gambar "Kestrel Works East DAY" (gagal load di load pertama, logo teks terlihat) | Logo teks "Kestrel Works East DAY" | Ganti dengan gambar logo asli bila tersedia | Low |
| 5 | Homepage | "We’re using the power..." | Gambar "Painting of a road and hills" | Kotak placeholder berlabel "Painting of a road and hills" — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 6 | Homepage | Newsletter | Textbox email + dropdown + tombol "Submit" (tidak dipakai saat observasi) | Form tampil tetapi inert (submit dicegah) — tidak ada pengiriman yang dikarang | Tidak perlu diperbaiki — perilaku form tidak terverifikasi | Low |
| 7 | Homepage | Cookie dialog | Dialog bawah ("Cookie settings" / "ACCEPT") — tidak diterima/ditolak; menutupi bawah hero dan baris copyright footer di screenshot | TIDAK ada di build (hanya didokumentasikan di spesifikasi §12) | Tidak perlu diperbaiki — dialog sengaja tidak direplika karena tidak ada interaksi yang tercatat | Low |
| 8 | Semua | Semua | Durasi / easing animasi persis | Durasi carousel hero kini terukur dari CSS (slideIn 2.4s, gambar 0.8s, caption 0.7s delay 0.6s); durasi animasi lain masih tidak tercatat; interval autoplay JS di build (5 detik) adalah implementasi, bukan klaim durasi terukur | Durasi kini terukur (lihat §8A); efek geser/fade belum diterapkan di build | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "SOLUTIONS", "IMPACT" (kiri); logo "Kestrel Works East DAY" di tengah (teks); "WHO WE ARE" (kanan).
- Hero carousel: 3 slide verbatim ("ProFerm, our premium Kestrel Works East done better." / "Watch Now"; "Powering Kestrel Works East applications." / "Discover Applications"; "See what’s new in our newsroom." / "Read More") + kontrol "prev" / "next" + dot "1", "2", "3" + autoplay.
- "Kestrel Works East done better." (heading statis) + paragraf lengkap + "Learn about ProFerm", "Partner with Us".
- "We’re changing the process, not the food." + "Changing the process means creating a kinder, greener supply chain." + "More On Our Mission" (seksi navy).
- "We’re using the power of precision fermentation to make a kinder, greener future a reality." + "Explore nth Bio".
- Newsletter: "Get the latest in your inbox." + textbox email (required) + dropdown "Please Select" (General, Press, Investor, Food Service Partner, Consumer Brand Partner) + "Submit".
- Footer: kolom Solutions / Impact / Who We Are / Learn More lengkap, termasuk "Sustainabillity" (double "l" / "bill"), "Ingredients" di dua kolom, "PFA"; LinkedIn/Instagram/Twitter/Facebook; "©2026 Kestrel Works East Day, Inc. and/or its affiliates."; Privacy Policy, Patents, Terms of Use.
- Halaman kedua ProFerm: "Kestrel Works East done better." + paragraf + bullet list 4 item + "It’s time to scale with impact." + "A new Kestrel Works East category." + "ProFerm™ Powering Applications" / "Meet ProFerm™ in Baked Goods" + "The Kestrel Works East that does more." + benefit + "How Kestrel Works East is ProFerm™" / "How Healthy is ProFerm™" + "Partner with us:" + "ProFerm powers categories to:" (4 poin) + "ProFerm is Kestrel Works East done better." + "Apply for a sample below." + footer sama.
- Kontradiksi dipertahankan apa adanya: "Kestrel Works East done better." sebagai heading slide 1 DAN heading statis (teks pendukung berbeda); "Sustainabillity" vs "Sustainability"; "Ingredients" di bawah Solutions DAN Who We Are; "PFA" tanpa penjelasan.
- Animasi §8A: 1 Terverifikasi, 5 BELUM TERAMATI — carousel autoplay + klik "next" direplika; hover SOLUTIONS, hover WHO WE ARE (hanya underline — tanpa gerakan), hover "Learn about ProFerm" / "Partner with Us", scroll, dan cookie dialog tidak diberi gerakan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek pergantian slide persis (horizontal slide / fade) dan durasi / easing-nya.
- Perilaku submit form newsletter dan isi dropdown setelah dipilih.
- Penjelasan "PFA" di footer.
- Kalimat yang terpotong di laporan (halaman ProFerm) — disalin hanya sampai titik potong.
- Durasi / easing semua animasi (tidak ada yang terukur).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
