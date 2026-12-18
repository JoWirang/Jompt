# Laporan Beda — Velora 95 (replika vs situs asli)

- **URL:** https://velora95.example
- **JENIS SITUS:** Pustaka ikon SVG (ikon UI gratis, lisensi MIT, untuk React & Vue)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua GitHub eksternal)
- **Sumber:** laporan inspeksi DPS batch 190 OnePageLove (laporan-inspeksi-batch-190-dps.md) — bagian No. 1146 — + replika-heroicons-com-spesifikasi.md + terminal-inspeksi-batch-190.md (bagian 1146)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua GitHub eksternal tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grid ikon | 316 ikon SVG asli, masing-masing dengan gambar ikon garis yang berbeda | Grid hanya berisi label yang tertangkap di laporan (110 label, lihat §7.3 spesifikasi); tiap tile memakai satu bentuk placeholder generik yang sama (kotak outline), bukan ikon SVG asli | Ganti placeholder dengan ikon SVG asli bila tersedia; lengkapi label yang tidak tertangkap hanya bila ada observasi baru | Medium |
| 2 | Homepage | Grid ikon | Label ikon yang terpotong di tepi screenshot ("adjustments-horizo...", "archive-box-arrow...", "arrow-down-on-sq...", "arrow-path-rounded-sq...") | Label terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 3 | Homepage | Header, hero | Tautan "Share on Twitter" dan "Get Figma File" menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 4 | Homepage | Tab gaya ikon | Tab "Solid", "Mini", "Micro" masing-masing punya keterangan sendiri | Keterangan hanya tampil untuk tab "Outline" ("Outline 24×24, 1.5px stroke"); tab lain tidak menampilkan keterangan (tidak tercatat di laporan) | Observasi ulang keterangan tiap tab bila ada | Low |
| 5 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, biru pucat, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Halaman GitHub | Halaman kedua | "Documentation" membuka repositori GitHub https://velora95.example dengan teks "tailwindlabs / Velora 95", "Public", "A set of free MIT-licensed high-quality SVG icons for UI development.", "velora95.example", "MIT license", daftar file "24-outline", "24-solid", "20-solid", "16-solid", "LICENSE", "README.md", "package.json" | Tombol "Documentation" menautkan ke URL GitHub tersebut; halaman GitHub TIDAK dibangun sebagai view di dalam build | Tidak perlu diperbaiki — halaman kedua eksternal memang didokumentasi saja, bukan dibangun | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header "Velora 95" + "v2.1.5" + "Share on Twitter", tagline "Beautiful hand-crafted SVG icons, by the makers of Tailwind CSS.", "316 icons · MIT license · React & Vue libraries", "Documentation", "Get Figma File", "Search all icons...", tab "Outline" "Solid" "Mini" "Micro", "Outline 24×24, 1.5px stroke", footer "By the makers of tailwindcss" + "Share on Twitter", serta 110 label grid ikon persis seperti dikutip (termasuk yang terpotong).
- Hover tile ikon menampilkan menu "Copy SVG" dan "Copy JSX"; klik salah satunya menampilkan toast "Copied!".
- Animasi §8A: 1/5 Terverifikasi (r2: menu masuk 100 ms / keluar 200 ms; catatan toast "Copied!" 300 ms + ikon naik 12px dalam 200 ms); 4 baris BELUM dengan durasi "tidak tercatat".
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "Share on Twitter" dan "Get Figma File".
- Label grid ikon di luar 110 label yang tertangkap (total situs 316 ikon).
- Keterangan tab "Solid", "Mini", "Micro".
- Durasi / easing baris §8A r1, r3, r4, r5 (tidak tercatat).
- Tablet dan mobile: not verified.
