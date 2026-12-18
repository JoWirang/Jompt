# Laporan Beda — Camber Design Prime (replika vs situs asli)

- **URL:** https://camberdesignprime.example
- **JENIS SITUS:** Agency (creative + technology studio)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** PARTIAL (grup cookie #21)
- **Sumber:** laporan inspeksi DPS batch 110 Landbook (laporan-inspeksi-batch-110-dps.md) — bagian No. 749 — + replika-nopio-com-spesifikasi.md + terminal-inspeksi-batch-110-dps.md (bagian 749)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — header + hero)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Maskot berupa animasi Lottie (line-art hitam-putih, file nopio-09.json) di kanan atas hero | Blok placeholder deskriptif "[GAMBAR] maskot line-art hitam-putih (Lottie, kanan atas hero)" — gambar asli tidak disalin, dan maskot dibuat statis | Ganti placeholder dengan gambar/animasi asli bila tersedia; konfirmasi gerak maskot secara visual dulu | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu muda pucat, hitam, kuning — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Di bawah hero | Ada konten di bawah hero (tidak teramati — scroll tidak dilakukan karena aturan cookie) | Tidak ada konten di bawah hero di build | Observasi ulang bagian bawah homepage setelah keputusan Jo soal dialog cookie | Medium |
| 4 | Homepage | Header, hero | Tautan nav ("OUR WORK", "WHAT WE DO", "CLIENTS", "ABOUT", "CONTACT") dan tombol "GET A QUOTE" / "GET A FREE QUOTE" menuju halaman/tujuan tertentu | Tautan/tombol tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan/tombol di situs asli | Low |
| 5 | Homepage | Dialog cookie | Dialog privasi/cookie muncul di kanan bawah ("We value your privacy…", tombol "Customise" / "Accept All") | Dialog TIDAK dibangun (aturan keras: banner cookie tidak pernah direplika); teksnya hanya tercatat di §12 | Tidak perlu diperbaiki — sesuai aturan | Low |
| 6 | Homepage | Hero | Kata terakhir headline ("box") tertutup dialog cookie di screenshot | Kata "box" ditulis lengkap di build (diambil dari HTML mentah situs) dengan catatan §11 | Tidak perlu diperbaiki — penulisan mengikuti instruksi drafting | Low |
| 7 | Homepage | Hero, maskot | Maskot Lottie loop 1,0 detik per data file animasi (terminal) — gerak tidak terkonfirmasi visual | Maskot dibuat statis; nilai 1,0 detik tidak dipakai sebagai durasi animasi di build | Konfirmasi gerak maskot secara visual; bila terkonfirmasi, animasikan dan isi §8A | Low |
| 8 | Semua | Semua | Homepage + halaman-halaman lain sebagai halaman terpisah (URL berbeda) | Satu file index.html; homepage saja, tanpa halaman kedua (halaman kedua BELUM TERAMATI) | Observasi halaman kedua setelah keputusan Jo; pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header "Camber Design Prime", nav "OUR WORK", "WHAT WE DO", "CLIENTS", "ABOUT", "CONTACT", tombol "GET A QUOTE", headline "CREATIVE +", "TECHNOLOGY", "UNDER ONE ROOF", "Digital for those who live outside the box" (kata "solutions" di dalam pil kuning terang), "GET A FREE QUOTE", "26 REVIEWS".
- Layout: halaman abu-abu muda pucat, teks hitam; wordmark hitam kiri atas; tombol pil hitam kanan atas; maskot garis hitam-putih di kanan atas hero.
- Dialog cookie tidak dibangun — sesuai aturan keras.
- Animasi §8A: r1 hero/maskot BELUM — tidak ada animasi yang diklaim di build; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi halaman di bawah hero (scroll tidak dilakukan).
- Hover pada nav, tombol, dan elemen hero.
- Halaman kedua dan tujuan semua tautan/tombol — menunggu keputusan Jo (grup cookie #21).
- Gerak maskot hero (Lottie loop 1,0 detik adalah kandidat terminal-only, bukan gerak terkonfirmasi).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
