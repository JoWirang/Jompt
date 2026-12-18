# Spesifikasi Replika 1:1 — Maren Lind Nine (marenlindnine.example)

- Nomor gabungan: 378 (DPS-500 #178)
- Sumber: Godly
- Jenis: Portofolio pribadi desainer / halaman perkenalan satu layar.
- URL: https://marenlindnine.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 36). Homepage dimuat 2× (load awal + reload), di-scroll atas-bawah, hover 2× pada satu-satunya tautan; tidak ada halaman kedua yang dibuka karena tidak ada tautan halaman kedua.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Maren Lind Nine
- Deskripsi: halaman perkenalan satu layar, tanpa header, tanpa menu, tanpa footer.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://marenlindnine.example
- Halaman kedua: tidak ada. Satu-satunya tautan adalah "Email" (tautan mail), yang membuka klien mail, bukan halaman — tautan itu tidak diklik, sehingga tidak ada halaman kedua yang dilaporkan.
- Tidak ada menu dan tidak ada navigasi.

## 3. Header & Navigasi

- Tidak ada header, tidak ada menu, tidak ada tombol.
- Satu-satunya tautan di seluruh halaman: "Email" (tautan mail), di dalam blok teks di kanan-tengah layar.

## 4. Hero

- Tidak ada hero terpisah; seluruh halaman adalah satu layar: logo monogram melingkar di kiri-tengah, satu glyph hitam raksasa di tengah, dan blok teks pendek di kanan-tengah.

## 5. Bagian Homepage

- Satu layar saja, tanpa konten di bawahnya. Urutan visual (kiri ke kanan):
  - Kiri-tengah: logo monogram melingkar.
  - Tengah: satu glyph hitam raksasa (bentuk seperti huruf "M" raksasa dengan bentuk lebih kecil seperti huruf "b" di kanan bawahnya) yang memanjang melampaui bagian atas dan bawah viewport.
  - Kanan-tengah: blok teks pendek — nama, peran saat ini, pemberi kerja sebelumnya, dan tautan "Email".
- Tidak ada konten lebih lanjut di bawah layar; halaman ini praktis setinggi satu layar, dengan glyph raksasa lebih tinggi dari viewport.

## 6. Logo & Glyph Raksasa

- Logo melingkar: lingkaran hitam berisi huruf bergaya (stylised lettering) yang tidak terbaca sebagai teks biasa di tangkapan layar — dibangun sebagai lingkaran, tanpa teks yang dikarang di dalamnya.
- Glyph raksasa: satu bentuk huruf hitam raksasa, seperti huruf "M" dengan bentuk lebih kecil seperti huruf "b" di kanan bawahnya; glyph memanjang melampaui tepi atas dan bawah viewport.
- Kedua gambar (logo melingkar dan glyph raksasa) dilaporkan browser sebagai "loading or decoding failed" pada setiap tampilan, meskipun keduanya terlihat ter-render di tangkapan layar — di build, glyph digambar sebagai bentuk huruf, bukan gambar.

## 7. Footer

- Tidak ada footer. Tidak ada teks tambahan di bawah blok teks kanan-tengah.

## 8. Animasi & Interaksi

- Scroll: glyph hitam raksasa bergeser pelan di dalam viewport saat scrolling ke bawah, memperlihatkan lebih banyak bagian bawahnya, sementara blok teks tetap diam — gerakan scroll-linked (pergerakan mengikuti posisi scroll, bukan animasi berwaktu).
- Hover (tautan "Email", 2×): tidak ada perubahan terlihat selain garis bawah permanen pada tautan; tidak ada gerakan.
- Load/otomatis: tidak ada animasi entrance, loop, atau otomatis yang teramati pada kedua load. Halaman statis selain geseran glyph yang digerakkan scroll.
- Tidak ada durasi yang terukur di mana pun pada homepage ini.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Glyph hitam raksasa bergeser pelan dalam viewport, teks tetap diam | Scroll, homepage, glyph tengah | TERVERIFIKASI (scroll-linked; gerakan mengikuti scroll, bukan animasi berwaktu) | tidak tercatat |
| 2 | Hover tautan "Email" | Hover 2×, blok teks kanan-tengah | BELUM TERAMATI (tidak ada perubahan selain underline permanen) | tidak tercatat |
| 3 | Animasi load/otomatis (entrance/loop) | Load, homepage | BELUM TERAMATI (tidak ada animasi entrance/loop yang teramati) | tidak tercatat |

Terdokumentasi: 1. Belum teramati: 2.

## 9. Warna & Tipografi

- Latar kuning mustard yang cerah dan datar; glyph raksasa dan logo melingkar berwarna hitam solid.
- Blok teks berwarna hitam, dengan gaya sans-serif polos yang kecil; nama ditebalkan, sisanya berbobot biasa, dan "Email" digarisbawahi.
- Tidak ada warna lain.
- Ukuran glyph (terukur dari CSS situs sendiri, lihat section INSPEKSI TERMINAL pada prompt final): sangat besar pada desktop dan jauh lebih kecil pada mobile; warna dideskripsikan dengan kata-kata di sini, nilai terukur dari stylesheet (kode hex dan nama font) hanya ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua

- Tidak ada halaman kedua. Satu-satunya tautan adalah "Email" (tautan mail) — tidak diklik, tidak membuka halaman.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi — kecuali ukuran glyph mobile yang tercatat dari CSS situs di section INSPEKSI TERMINAL pada prompt final.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tautan "Email" tidak diklik; alamat mail tujuan tidak tercatat (tidak terlihat di layar) — jangan dikarang di build; tautan dibangun sebagai tautan mail tanpa alamat yang dikarang (data-dead).
- Glyph dibangun sebagai bentuk huruf, bukan gambar, karena gambar aslinya dilaporkan gagal di-decode oleh browser observasi meskipun terlihat ter-render.
- Geseran glyph yang digerakkan scroll dibangun dengan pendengar scroll (tanpa durasi berwaktu); blok teks dibangun tetap diam saat scroll.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie atau pop-up yang muncul selama observasi.
- Nilai durasi dari CSS platform Cargo (modal login 280ms, quick-view 222/333ms, loader spin 12s, page-transition 120–280ms) adalah chrome platform, bukan animasi situs ini — nilai itu hanya tercatat di section INSPEKSI TERMINAL pada prompt final dan TIDAK dikaitkan ke baris §8A mana pun; semua durasi §8A tetap "tidak tercatat".
- Keyframes `scrollAnimation*` di CSS platform berbasis persentase tanpa durasi detik — tidak ada durasi yang bisa diisi untuk §8A #1.
- Isi huruf bergaya di dalam logo melingkar tidak terbaca sebagai teks biasa — tidak dikarang.
- Alamat mail tujuan tautan "Email" tidak tercatat — tidak dikarang.
