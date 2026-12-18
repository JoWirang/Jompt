# Laporan Beda — Dispatch Press East (replika vs situs asli)

- **URL:** https://dispatchpresseast.example
- **JENIS SITUS:** Situs personal / founder — konsultan desain (dispatchpresseast.example)
- **Tanggal observasi:** 29 Nov 2026 ~14:26 Makkah
- **Sumber:** laporan inspeksi batch-140-dps-gallery (laporan-inspeksi-batch-140-dps.md) + replika-felicedellagatta-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (black, white, dimgray — bukan kode hex terukur); font memakai keluarga generik sans-serif / cursive | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Foto potret | Foto potret asli (hitam-putih, bundar, 64px) | Blok placeholder bundar berlabel "[GAMBAR] Foto potret Dispatch Press East, hitam-putih, bundar" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Konten saat load | Tiap reload diawali layar hitam polos penuh, konten baru muncul setelahnya | Konten tampil langsung tanpa layar hitam awal dan tanpa fade-in | Tidak ada — r1 BELUM, tidak ada mid-transition yang tertangkap; fade-in 2 detik terminal-only tidak dibangun | — |
| 4 | Homepage | Tanda tangan | Tanda tangan tulisan tangan asli (gambar) | Teks "Dispatch Press East" dengan keluarga generik cursive | Ganti dengan gambar tanda tangan asli bila tersedia | Low |
| 5 | Homepage | Kursor | Kursor custom mata: oval putih 38×25px + pupil hitam 10px→15px saat hover link, follow lag 0.28, clip-path 0.16s, pupil 0.14s | Oval putih mengikuti mouse, pupil membesar saat hover link — perubahan state instan tanpa durasi transisi | Tidak ada — nilai durasi terminal-only (r2 BELUM); transisi tidak dibangun sesuai observasi instant swap | — |
| 6 | Homepage | Link "Reach out." / "Connect on LinkedIn" | Link (tujuan tidak teramati) | Ditampilkan sebagai teks bergaris bawah tanpa href (tujuan tidak teramati, tidak ditebak) | Isi href bila tujuan teramati | Low |
| 7 | Halaman kedua | dispatchpresseast.example | Situs eksternal terpisah (latar terang, "dispatchpresseast.example©", "Work", "Why us", "Our website is better than our competition.") | Tidak dibangun sebagai view; hanya didokumentasikan di §9; link "dispatchpresseast.example" di intro menaut ke situs eksternal | Tidak ada — halaman kedua EKSTERNAL, sesuai aturan | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Hi, my name is Dispatch Press East,", seluruh paragraf intro dan "MORE ABOUT ME:", "At the center of it all is a simple idea: doing good work with good people.", "Dispatch Press East", "hello@dispatchpresseast.example", "Connect on LinkedIn".
- Satu kolom tengah sempit di latar hitam, teks putih, link bergaris bawah putih, tanpa header/navigasi/footer.
- Kursor mata dibangun mengikuti mouse dengan pupil yang membesar saat hover link (bentuk sesuai observasi + terminal).
- §8A 0/2 sesuai keputusan parent: r1 dan r2 BELUM, durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r1–r2: tidak tercatat. (Nilai terminal fadeIn 2s + delay 300ms dari nama class, dan nilai kursor mata 0.16s/0.14s/0.1s/lag 0.28 hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.)
- Tujuan link "Reach out." dan "Connect on LinkedIn".
- Label tombol pill putih kanan atas di halaman kedua dispatchpresseast.example (tidak terbaca).
- Tablet dan mobile: not verified.
