# Laporan Beda — PulsePlay 35 (replika vs situs asli)

- **URL:** https://pulseplay35.example
- **JENIS SITUS:** Situs produk aplikasi Mac — aplikasi menu bar untuk kamera Ring
- **Tanggal observasi:** 28 Nov 2026, ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998
- **Sumber:** laporan inspeksi DPS batch 67 (laporan-inspeksi-batch-67-dps.md) — bagian No. 534 — + replika-onlook-cam-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Privacy sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Artwork hero pita sutra biru/ungu/oranye/pink; foto "Front door" dan "Back Door"; render doorbell Ring silver | Semua gambar berupa placeholder berlabel [Foto: …] | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 2 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, abu-abu, putih, kuning — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Jam menu bar | Jam live "Sat 28 Nov 03:54" (03:52 di load pertama), titik dua berkedip tiap detak | Jam live JS nyata berdetak tiap 1 detik dengan titik dua berkedip; tanggal/waktu mengikuti jam perangkat yang membuka build, bukan tanggal observasi yang dibekukan | Tidak perlu diperbaiki — jam live memang mengikuti waktu perangkat | Low |
| 4 | Homepage | Scroll fade-in | Section (fitur, activity log, FAQ) memudar masuk saat memasuki viewport; durasi tidak tercatat | Fade diterapkan dengan durasi placeholder 0,8 detik (stand-in build — bukan nilai situs asli); durasi §8A baris 2 tetap "tidak tercatat" | Ukur durasi fade persis bila memungkinkan | Low |
| 5 | Homepage | FAQ | 7 pertanyaan dengan jawaban tertutup; sorotan abu terlihat pada satu pertanyaan di screenshot | 7 pertanyaan ditampilkan sebagai tombol inert tanpa jawaban dan tanpa efek hover — baris hover dicatat BELUM TERAMATI sesuai catatan drafting header laporan | Tidak perlu diperbaiki — jawaban tidak pernah terlihat; status hover mengikuti catatan drafting | Low |
| 6 | Privacy | Fade-in | Halaman nyaris hitam saat load, teks penuh setelah menunggu 5 detik (5 detik = jeda tunggu pengamat, BUKAN durasi) | Fade-in diterapkan 0,9 detik ease-out dengan delay 0,25 detik (total 1,15 detik); jeda tunggu 5 detik TIDAK direplika sebagai jeda | Tidak perlu diperbaiki — 5 detik adalah jeda tunggu, bukan durasi | Low |
| 7 | Homepage | Mockup aplikasi | Panel "Ring Cameras" "3" dengan tile "Front door", "Back Door", dan tile ketiga terpotong di tepi viewport | Tile ketiga ditampilkan penuh sebagai tile berlabel [Foto kamera] tanpa teks tambahan | Tidak perlu diperbaiki — isi tile ketiga tidak terlihat di screenshot | Low |
| 8 | Homepage | Activity log | "Jun 14, 2026 at 14:0" terpotong di tepi viewport | Ditulis apa adanya "Jun 14, 2026 at 14:0" — tidak dilengkapi | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Menu bar simulasi: "🍎" "PulsePlay 35" "File" "Edit" "View" "Help" | ikon dan jam live di kanan; hero "Ring in your menu bar".
- "At home on your Mac." + "Live views, motion alerts, and instant replay" / "right in your menu bar." + panel "Ring Cameras" "3".
- Tiga fitur: "Every camera, one click" / "Never miss a thing" / "Two-way talk" + teks masing-masing.
- Activity log: "Front Door", "Jun 14, 2026 at 14:0", "0:00" / "0:30", "2PM", "Motion detected", "3PM".
- "Nothing leaves your Mac" + paragrafnya; FAQ 7 pertanyaan; footer "© 2026 · Download · Privacy · Follow" + disclaimer Wireframe Design Studio / Ring LLC / Amazon.
- Halaman Privacy lengkap (§9 spec) kecuali bagian "Contact" yang tidak tercapai.
- Tidak ada navigation bar dan tidak ada tombol download di hero; tidak ada harga; tidak ada modal cookie.
- Animasi §8A: jam menu bar live diterapkan (JS nyata); scroll fade-in diterapkan (durasi placeholder, §8A tetap "tidak tercatat"); Privacy fade-in diterapkan (0,9 detik ease-out, delay 0,25 detik); hover FAQ ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Jawaban 7 pertanyaan FAQ (tertutup, tidak pernah terlihat).
- Bagian "Contact" halaman Privacy (tidak tercapai di screenshot).
- Efek hover FAQ (§8A baris 3) — dicatat BELUM TERAMATI sesuai catatan drafting header laporan.
- Tujuan tautan footer "Download" dan "Follow" (tidak diklik).
- Fungsi kontrol grid/single-view dan gear di dalam mockup.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
