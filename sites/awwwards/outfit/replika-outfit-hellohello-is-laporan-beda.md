# Laporan Beda — Rivulet Ceramics (replika vs situs asli)

- **URL:** https://rivuletceramics.example
- **JENIS SITUS:** Toko online (merchandise / pakaian) — Rivulet Ceramics
- **Tanggal observasi:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 12 (laporan-inspeksi-batch-12-dps.md) — bagian Site 1 (No. 256) — + replika-outfit-hellohello-is-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view produk "Off by Design" sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (ivory/krem, merah, hitam, putih, abu-abu muda — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Huruf "Rivulet Ceramics®" sangat besar dengan foto terpotong di dalam huruf | Huruf "Rivulet Ceramics®" merah solid; foto di dalam huruf tidak direproduksi (tidak ada gambar) | Ganti huruf dengan foto terpotong asli bila tersedia | Medium |
| 3 | Homepage | Shop grid | Foto produk asli (hitam di latar merah atau pucat) | Kotak placeholder berlabel "[product photo]" (merah atau abu-abu muda, bergantian) | Ganti placeholder dengan foto produk asli bila tersedia | Medium |
| 4 | Homepage | Intro counter | Counter menghitung "000" sampai "100" di tengah dengan lingkaran merah kecil, lalu hero tersusun; durasi tidak tercatat | Counter dihitung via JS dengan interval placeholder; hero tersusun setelah counter selesai | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan placeholder | Low |
| 5 | Homepage | Transisi halaman | Panel merah terang full-screen dengan huruf acak/tumpang tindih gaya "O__TFiT" menyapu masuk saat produk diklik; durasi tidak tercatat | Panel merah dengan teks "O__TFiT" ditampilkan sebentar (placeholder) lalu halaman produk muncul | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan placeholder | Low |
| 6 | Homepage | Tombol tema | Tombol "Switch to dark theme" / "Switch to light theme" / "Switch to red theme" (3 lingkaran); hover tanpa perubahan terlihat; klik TIDAK diuji | Tombol ditampilkan sebagai kontrol inert (tanpa efek klik) | Uji klik tombol tema di situs asli bila memungkinkan, lalu terapkan perilakunya | Low |
| 7 | Homepage | Tumpang tindih header | Dalam satu screenshot, teks header tumpang tindih ("Rivulet Ceramics®" di atas "++", "Shop" di atas "VISIT ++ WEBSITE") | Header ditampilkan rapi tanpa tumpang tindih | Tidak perlu diperbaiki — tumpang tindih tercatat hanya sebagai teramati di satu screenshot, bukan tampilan normal | Low |
| 8 | Produk | Foto produk 1 | Area foto pertama abu-abu pucat polos pada tampilan pertama, lalu foto merah saat scroll ke bawah | Placeholder foto 1 mulai abu-abu muda lalu berubah merah saat di-scroll (meniru perilaku yang teramati) | Ganti placeholder dengan foto asli bila tersedia | Low |
| 9 | Produk | Foto produk 2 | Punggung kaos hitam di latar merah dengan teks "; time™ (off)" dan tato kecil di leher pemakai | Kotak placeholder berlabel dengan deskripsi isi foto | Ganti placeholder dengan foto asli bila tersedia | Low |
| 10 | Produk | "Add to Bag ↗" | Tombol disabled berlabel "Please select an option" sampai ukuran dipilih; tidak ada ukuran yang dipilih dan tidak ada yang ditambahkan saat observasi | Memilih ukuran mengaktifkan tombol (sesuai kondisi "sampai ukuran dipilih"); klik tombol tidak melakukan apa-apa (tidak diuji di situs asli) | Uji klik "Add to Bag" di situs asli bila memungkinkan | Low |
| 11 | Produk | Halaman produk lain | 12 produk lain (Tote-ally Fine, Not for Sale, dst.) masing-masing punya halaman produk sendiri | Hanya tile "Off by Design" yang bisa diklik ke halaman produk; 11 tile lain inert saat diklik (halaman produknya tidak teramati) | Observasi halaman produk lainnya bila memungkinkan, lalu bangun view-nya | Low |
| 12 | Semua | Semua | Durasi / easing animasi persis | Semua durasi animasi di build adalah placeholder — durasi asli tidak tercatat di laporan | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan placeholder | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "Rivulet Ceramics®", "Shop", "Bag ( 0 )", tombol tema (3 lingkaran: hitam, putih dengan outline, merah); hover "Shop" menampilkan garis bawah merah.
- Hero: "Rivulet Ceramics®" sangat besar + tanda "++" merah kecil; tidak ada headline kalimat.
- Intro: counter "000" sampai "100" di tengah dengan lingkaran merah kecil, lalu hero tersusun.
- Shop grid: 13 produk dalam urutan tampil dengan nama dan harga persis ("Off by Design" $36.50; "Tote-ally Fine" $27.50; "Not for Sale" $31.50; "Not Your Type" $36.50; "Time Off" $36.50; "Pixel Perfect" $36.50; "Syntax Error" $36.50; "Pixel (ish)" $36.50; "Overthinker" $36.50; "Design is Dead" $36.50; "Mood: Online" $36.50; "Mood: Offline" $36.50; "404 Energy" $36.50).
- Hover tile produk: badge lingkaran merah solid "VIEW MORE" muncul dan mengikuti kursor.
- Scroll: gambar dan teks produk fade/slide masuk saat memasuki viewport.
- "Made to be worn." / "Or judged. Or both." / "©26" / "Created by the ++Rivulet Ceramics team, this store and signature collection celebrates our collective creativity, curiosity and love for the craft."
- Footer: "++Rivulet Ceramics" / "All rights reserved ©2026" / "Libertad 2529" / "Office 102" / "Montevideo, Uruguay" / link lengkap / "MENU" / "VISIT ++ WEBSITE" / "View all products".
- Halaman produk "Off by Design": "← Return to Shop" / "Off by Design" / "$36.50" / "A soft reminder that not everything needs to be bold and urgent. Syntax break approved." / "Color" "Black" / ukuran "M" "L" "XL" "2XL" "S" (S terakhir) / kuantitas "− 1 +" / "Add to Bag ↗" disabled "Please select an option" / foto kedua "; time™ (off)".
- Kontradiksi dipertahankan apa adanya: "©26" vs "All rights reserved ©2026"; 13 item tanpa total yang dinyatakan.
- Animasi §8A: 4 Terverifikasi, 3 BELUM TERAMATI — build mengimplementasikan keempat animasi terverifikasi dan tidak menambahkan gerakan untuk yang BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik tombol tema (dark / light / red).
- Halaman produk 12 produk selain "Off by Design".
- Durasi / easing semua animasi (counter intro, transisi panel merah, badge "VIEW MORE", fade/slide scroll).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
