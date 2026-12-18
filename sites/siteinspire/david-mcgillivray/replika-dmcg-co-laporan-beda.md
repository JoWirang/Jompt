# Laporan Beda — Camille Laurent Craft (replika vs situs asli)

- **URL:** https://camillelaurentcraft.example
- **JENIS SITUS:** Portfolio (design office)
- **Tanggal observasi:** 29 Nov 2026 (laporan inspeksi batch 183 DPS, Gelombang 37)
- **Sumber:** laporan inspeksi DPS batch 183 (laporan-inspeksi-batch-183-dps.md) — bagian No. 1114 — + replika-dmcg-co-spesifikasi.md + terminal-inspeksi-batch-183.md (bagian 1114)
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman studi kasus Endless Engine sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, studi kasus | Semua proyek | Foto/gambar asli (skuter, telepon/kursi kayu, simpul perak, kartu hitam, perangkat oval) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, kuning-hijau pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Pill label proyek | Pill muncul opacity 0,18 detik, scale spring visualDuration 0,35 detik, width 0,42 detik delay 0,05; reveal teks 0,36 detik delay 0,14; deskriptor bergilir tiap 1,6 detik; posisi set langsung dari pointermove tanpa smoothing (terukur terminal, fill §8A r3) | Pill mengikuti kursor dengan posisi set langsung dari pointermove (tanpa smoothing); durasi kemunculan memakai nilai fill di atas (opacity 0,18 detik, scale 0,35 detik, width 0,42 detik delay 0,05, reveal teks 0,36 detik delay 0,14); interval 1,6 detik berjalan dengan crossfade 0,24 detik, tapi hanya satu deskriptor per proyek yang teramati sehingga yang dirotasi adalah deskriptor teramati itu | Tidak perlu diperbaiki — nilai fill diterapkan; deskriptor lain tidak dikarang | Low |
| 4 | Homepage | Proyek Ovira | Cincin bercahaya hilang saat hover dalam satu langkah; video loop tidak bisa dikesampingkan (BELUM) | Cincin (placeholder) disembunyikan saat hover dalam satu langkah, tanpa crossfade | Tidak perlu diperbaiki — sesuai yang teramati (satu langkah, BELUM) | Low |
| 5 | Homepage | Pergantian proyek | Proyek berikutnya meluncur masuk blur di tepi, header ikut blur (scroll-linked, BELUM) | Proyek berganti saat scroll dengan efek blur sederhana pada proyek masuk dan header | Tidak perlu diperbaiki — durasi persis tidak tercatat | Low |
| 6 | Semua | Semua | Homepage + studi kasus sebagai halaman terpisah (URL berbeda: / dan /work/infinitemachine) | Satu file index.html; studi kasus sebagai view terpisah yang diganti lewat klik proyek (keterbatasan kemasan satu file); tombol "← Back" di view studi kasus adalah tambahan build (bukan elemen teramati) agar bisa kembali | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Header/footer | Tujuan tautan "About", "Contact", "Projects", "Catalog" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik; "Catalog" hanya di-hover tanpa perubahan) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Proyek selain Endless Engine | Tujuan klik proyek Archly, Hedgerow, Westerna, Ovira, Grotto, Shoalbank | Proyek tidak bisa diklik ke mana pun di build (tujuan BELUM TERAMATI — tidak diklik saat observasi) | Cek tujuan klik proyek di situs asli | Low |
| 9 | Homepage | Gambar | Dua gambar dilaporkan tidak tersedia pada load 1 | Semua placeholder tampil normal di build | Tidak perlu diperbaiki — gambar yang mana tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: header "About", "Contact", "Projects", "Catalog"; wordmark "The" / "Design Office" / "of Camille Laurent Craft"; footer "Brand & software design" / "Made in New York".
- Urutan proyek: Endless Engine (skuter) → Archly (telepon, kursi kayu) → Hedgerow (simpul perak) → Westerna (kartu hitam) → Ovira (perangkat oval, cincin bercahaya).
- Pill label persis: "Archly Prototyping" ("Archly" tebal, "Prototyping" abu-abu), "Hedgerow Brand", "Westerna Brand", "Ovira Hardware" (di kiri perangkat), "Ovira Brand" (di kursor saat hover perangkat).
- Preview kuning-hijau pucat: "Watch the Trailer" dan "Download on the" / "App Market".
- Teks dalam gambar kartu Westerna: "NFC ))", "Blockchain" / "Verified" / "by" / "Westerna®", dan "■ CHIP 16K9QKK5RZS7" di bawah kartu.
- Studi kasus Endless Engine: "ENDLESS ENGINE" dan kedua paragraf intro persis, plus "Grotto" pada satu thumbnail kecil.
- Nama proyek HANYA di pill pengikut kursor — tidak ada nama proyek yang ditampilkan di homepage itu sendiri.
- Hover "Catalog": tidak ada perubahan warna atau bentuk; pill hilang saat kursor pindah ke "Catalog".
- Tidak ada banner cookie; tidak ada teks cookie/privacy yang terlihat di screenshot mana pun.
- Animasi §8A: pill label mengikuti kursor (Terverifikasi, dengan nilai fill terminal) diterapkan; pergantian proyek saat scroll, sticky header/footer, hilangnya cincin Ovira, hover "Catalog", dan pindah ke studi kasus — ditandai BELUM, tidak dibuat sebagai animasi berdurasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Label proyek Grotto dan Shoalbank (tidak tertangkap di screenshot — tidak dikutip di build).
- Cincin bercahaya Ovira hilang saat hover sebagai animasi (satu langkah; video loop tidak bisa dikesampingkan).
- Hover "Catalog" sebagai animasi.
- Pindah ke studi kasus sebagai gerakan (tidak ada frame slide/fade yang tertangkap).
- Pergantian proyek saat scroll sebagai gerakan berdurasi (scroll-linked).
- Header/footer tetap sebagai gerakan (sticky).
- Tujuan tautan "About", "Contact", "Projects", "Catalog".
- Tujuan klik pada proyek selain Endless Engine.
- Gambar mana yang tidak tersedia pada load 1.
- Durasi / easing semua animasi lain (tidak tercatat).
- Tablet dan mobile: not verified.
