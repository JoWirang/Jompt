# LAPORAN PERBEDAAN — Replika vs Situs Asli: VoxelForge (VOXEL-PUNK Drive)
# URL: https://voxelforge.example
# JENIS SITUS: Lain-lain — game mengemudi WebGL/WebGPU yang bisa dimainkan (SATU halaman)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi batch 22 (2 gerakan terdokumentasi, 5 belum teramati; situs tidak pernah bisa dipakai di browser ini — preloader macet di COMPILING SHADERS, ENTER disabled).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/02-night-drive-racing-game/threejspunk-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-threejspunk-com-spesifikasi.md) dan berkas
# observasi (awwwards-research-2026-11-22.md bagian 2 + awwwards-fase-0-batch1-2026-11-22.md
# bagian 02), termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu halaman game, 21 KB, self-contained, inline CSS+JS).
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 29/29 teks kunci terkonfirmasi ada di index.html
  ("VOXEL-PUNK — A rain-soaked city under neon.", "Chase every light. Own the night.",
  "Press ENTER to start", "STREAMING MESHES", "WIRING WORLD", "COMPILING SHADERS",
  "NEON·FM", "NEON NIGHTS", "RACE STANDINGS", "1ST", "24TH", "7TH", "MARLO VESSANI",
  "TURBO RAIN / 60FPS / SEASON 1", semua 11 label kontrol, "MAP", "CONTINUE").
- Yang paling merusak kemiripan: logika game penuh (mengemudi 3D real-time, 50+ misi,
  garage, map, nitro) TIDAK direplikasi — replika memakai canvas stand-in neon + HUD
  sederhana. Ini disengaja dan dicatat jujur (preseden Don't Look Up).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Satu halaman | Gameplay / tampilan mengemudi | Game 3D real-time penuh (Three.js/WebGPU): mengemudi, drifting, nitro boost, garage customization, 50+ misi, in-game map, color-grading, camera view modes | Canvas 2D stand-in: garis neon bergerak + HUD (kecepatan, gigi, timer, minimap sederhana). Tidak ada misi, tidak ada garage, tidak ada dunia 3D | Tidak ada perbaikan realistis dalam pass replika ini — membangun ulang game Three.js/WebGPU penuh berada di luar cakupan replika 1:1. Catat tetap sebagai batasan | Critical |
| 2 | Satu halaman | Title screen — kota neon | Kota neon 3D asli (Three.js/WebGPU) dilihat melalui lensa/vignette melingkar rain-on-glass, dengan tetes hujan dan neon blur | Canvas 2D stand-in: gedung + jendela neon, mobil merah dengan jejak pink, tetes hujan animasi, vignette radial melingkar | Ganti stand-in dengan render 3D yang paling mirip bila tersedia; tanpa aset asli, perbedaan ini tetap | High |
| 3 | Satu halaman | HUD mengemudi | Kecepatan live, gigi, timer, minimap asli — nilai dan label persisnya tidak terekam dalam catatan | HUD stand-in: kecepatan 0–180 km/h (model sederhana), gigi 1–5, timer MM:SS.cc, minimap kurva Bezier + dot | Observasi ulang tampilan mengemudi live dan catat label/nilai/format HUD persis, lalu samakan | High |
| 4 | Satu halaman | Radio NEON·FM | 5 stasiun + opsi URL radio kustom; hanya "NEON NIGHTS" yang terekam | Widget menampilkan "NEON·FM / NEON NIGHTS" + tombol PLAY/PAUSE + slider volume; tombol hanya toggle label (tidak ada audio — tidak ada URL stream yang terekam) | Observasi ulang: catat nama ke-5 stasiun dan bentuk opsi URL kustom; tambahkan bila terverifikasi. Jangan mengarang nama stasiun | High |
| 5 | Satu halaman | RACE STANDINGS | Panel "RACE STANDINGS / 1ST 24TH 7TH" — konteks/urutan tiap angka tidak terekam | Panel menampilkan "RACE STANDINGS" + "1ST 24TH 7TH" dalam satu baris | Observasi ulang panel: catat konteks tiap angka (posisi pemain? balapan? musim?) dan layout persisnya | Medium |
| 6 | Satu halaman | Loading screen | Load pertama 35% → 70% → "COMPILING SHADERS"; load kedua macet 45+ detik di 35% "STREAMING MESHES" | Loader menghitung 0→100 dengan status berganti di 35 ("WIRING WORLD") dan 70 ("COMPILING SHADERS"), lalu masuk title screen | Perilaku macet di 35% adalah batasan observasi, bukan perilaku yang harus ditiru — tidak ada perbaikan. Durasi total load asli tidak tercatat, jadi ritme hitungan replika adalah pendekatan | Medium |
| 7 | Satu halaman | Tombol CONTINUE & corner marks | Tombol "CONTINUE" (disabled saat loading); corner mark "MARLO VESSANI" dan "TURBO RAIN / 60FPS / SEASON 1" — posisi persis tidak terekam | CONTINUE di bawah "Press ENTER to start" (tengah); "MARLO VESSANI" kiri-atas, "TURBO RAIN / 60FPS / SEASON 1" kanan-atas — posisi ini ASUMSI, bukan hasil observasi | Amati posisi persis kedua elemen di situs asli dan pindahkan bila berbeda | Medium |
| 8 | Satu halaman | MAP | Tombol "MAP" membuka tampilan map dalam game (isi map tidak terekam) | Tombol "MAP" membuka overlay grid biru/ungu dengan dot magenta + "TURBO RAIN / SEASON 1" — isi grid adalah stand-in | Observasi ulang isi tampilan map asli dan bangun sesuai catatan | Medium |
| 9 | Satu halaman | Responsif | Layout tablet/mobile tidak teramati; kontrol mobile tidak terekam | Replika memakai layout desktop dengan clamp() dasar — layout mobile ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Satu halaman | Tipografi | Futuristic/technical sans, wide letter-spacing, uppercase; numeral blocky pixel/segmented untuk persen loading dan wordmark | Font sistem (Segoe UI/Helvetica/Arial + Courier New monospace) sebagai pendekatan; numeral loading monospace | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Satu halaman | Warna | #B555C6 dan #3F46DC dipublikasikan Awwwards; warna lain perkiraan visual | Replika memakai #B555C6 dan #3F46DC verbatim + magenta/cyan/hijau neon sebagai perkiraan visual | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Satu halaman | Radio — label tombol | Keberadaan play/pause + volume terekam; label tombol persis tidak terekam | Tombol berlabel "PLAY"/"PAUSE" (teks tombol ini asumsi) + slider volume | Verifikasi label tombol asli dan samakan bila berbeda | Low |
| 13 | Satu halaman | Credit / tautan keluar | Tautan keluar credit (Marlo Vessani, Ketta, GitHub, dst.) — URL tidak terekam satu per satu | Tidak ada tautan credit di replika (URL tidak terverifikasi = jangan dibuat) | Observasi ulang dan catat tiap URL credit; tambahkan tautan bila terverifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loading screen: latar hitam, ring progress melingkar tipis, numeral persen besar, status "STREAMING MESHES" → "WIRING WORLD" → "COMPILING SHADERS" (berganti di 35 dan 70, sesuai urutan teramati).
- Title screen: headline "VOXEL-PUNK — A rain-soaked city under neon." + subline "Chase every light. Own the night." + "Press ENTER to start" + tombol "CONTINUE" (disabled selama loading, aktif setelah load).
- Daftar kontrol kiri-bawah: 11 label verbatim lengkap (WASD DRIVE, ARROWS STEER, SPACE HAND BRAKE, SHIFT NITRO, R RESET, ESC PAUSE, M MAP, L LIGHTS, 1/2/3/4 CHASE CAM, C CAMERA MODE, F FLIP CAR).
- Widget radio: "NEON·FM / NEON NIGHTS" + play/pause + volume, tengah-bawah.
- Panel RACE STANDINGS: "RACE STANDINGS / 1ST 24TH 7TH", kanan-bawah.
- Tombol MAP: kanan-bawah.
- Corner marks: "MARLO VESSANI" dan "TURBO RAIN / 60FPS / SEASON 1".
- Kontrol keyboard di tampilan mengemudi: WASD/panah (kecepatan), Space (hand brake), Shift (nitro), R (reset), ESC (pause), M (map), L (lights), 1/2/3/4 + C (chase cam), F (flip car/reset kecepatan) — sesuai label yang tercatat.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu navigasi, sub-halaman, header, footer, form, popup, banner cookie, newsletter, login, keranjang, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 3, 4, 5, 7, 8, 13 (HUD mengemudi, nama stasiun radio, konteks standings, posisi CONTINUE/corner marks, isi map, URL credit).

## Batasan yang jujur
- Logika game penuh TIDAK direplikasi 1:1 (item 1) — preseden Don't Look Up: replika meniru layar loading, layar judul, daftar kontrol, widget radio, panel RACE STANDINGS, HUD, dan tombol MAP/CONTINUE dari teks yang tercatat.
- Data live (kecepatan, gigi, timer, minimap) di replika adalah stand-in yang digerakkan input keyboard, bukan simulasi dunia 3D asli.
- Detail gameplay (50+ misi, garage, map, nitro) berasal dari deskripsi Awwwards, bukan dari bermain — game tidak berhasil dimainkan saat observasi (load macet 45+ detik di 35% "STREAMING MESHES", ENTER disabled pada load pertama).
- Kota neon 3D asli tidak disalin mentah — replika memakai stand-in canvas dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
