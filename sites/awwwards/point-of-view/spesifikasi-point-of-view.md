# SPESIFIKASI REPLIKA — Ridgeline Press

- URL: https://ridgelinepress.example
- Jenis situs: Pameran interaktif sejarah lensa/kacamata (per daftar fase 2 — TIDAK terverifikasi live)
- Tanggal observasi: 27 Nov 2026 (05:59–06:12 +03), viewport desktop; homepage dibuka di Environment 1 dan Environment 2; semua path dicoba; plain HTTP juga dicoba — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: situs TIDAK DAPAT DIAMATI SAMA SEKALI.

## §1. IDENTITAS

- Nama situs: Ridgeline Press
- URL: https://ridgelinepress.example
- Jenis situs: Pameran interaktif sejarah lensa/kacamata (per daftar fase 2 — deskripsi ini BUKAN konten halaman yang terverifikasi)
- Tanggal observasi: 27 Nov 2026 (05:59–06:12 +03)

## §2. PETA SITUS

- Situs TIDAK dapat dimuat sama sekali. TIDAK ADA satu pun subpage yang terverifikasi. Kelima path TIDAK ADA yang termuat — JANGAN bangun subpage.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Gagal — DNS/connection reset (dua environment, HTTPS + HTTP) |
| Pricing | /pricing | Gagal — DNS/connection reset |
| About | /about | Gagal — DNS/connection reset |
| Blog | /blog | Gagal — DNS/connection reset |
| Contact | /contact | Gagal — DNS/connection reset |
| Careers | /careers | Gagal — DNS/connection reset |

## §3. PALET WARNA

- Tidak dapat diverifikasi — replika memakai skema netral gelap untuk halaman catatan.

## §4. TIPOGRAFI

- Tidak dapat diverifikasi — replika memakai tipografi sistem netral untuk halaman catatan.

## §5. LAYOUT UMUM

- Tidak dapat diverifikasi — replika hanya halaman catatan.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): HANYA halaman catatan berisi fakta terverifikasi + anotasi "WAJIB diganti seluruhnya begitu observasi live berhasil". JANGAN bangun hero/section/footer dari snippet atau deskripsi daftar.

## §7. KONTEN TEKS (fakta terverifikasi SAJA)

- Fakta 1: Domain ada — hasil pencarian a web search engine "ridgelinepress.example - Ridgeline Press" dengan snippet "A long read about the history of glasses: from polished reading stones to experimental spectacles. How a si…" — snippet TERPOTONG; bukan bukti isi halaman.
- Fakta 2: Daftar fase 2: "Ridgeline Press | https://ridgelinepress.example | Awwwards | Pameran interaktif sejarah lensa/kacamata" (catatan daftar, BUKAN konten halaman yang terverifikasi).
- Fakta 3: Situs tidak dapat dimuat sama sekali — percobaan pertama Environment 1 (05:59–06:07 +03): pertama error Chrome "This site can't be reached" / "name_not_resolved"; setelah satu reload "The connection was reset." / "ERR_CONNECTION_RESET"; retry lanjutan + retry setelah menunggu 60 detik gagal identik; varian www https://ridgelinepress.example gagal "DNS_PROBE_FINISHED_NXDOMAIN". Percobaan kedua Environment 2 (06:08–06:12 +03): homepage gagal load pertama + reload dengan "ERR_CONNECTION_RESET"; kelima sub-path gagal identik; rute plain HTTP dicoba — https://ridgelinepress.example menampilkan peringatan HTTPS Chrome ("ridgelinepress.example doesn't support a secure connection with HTTPS" / "Attackers can see and change information you send or receive from the site", tombol "Go back" dan "Continue to site"); setelah jawaban YES dari Agot untuk mengklik tombol level browser "Continue to site" saja (navigasi level browser, bukan konten situs; tanpa sign-in/form/pembayaran), tetap gagal "ERR_CONNECTION_RESET"; https://ridgelinepress.example juga gagal.
- BUKAN bot check, BUKAN halaman 404.

## §8. FORMULIR

- Tidak dapat diverifikasi — TIDAK ADA form di replika.

## §9. POPUP / OVERLAY

- Tidak dapat diverifikasi — TIDAK ADA overlay di replika.

## §10. PERILAKU / INTERAKSI

- Tidak dapat diverifikasi — tidak ada perilaku yang dapat direplikasi.

## §11. RESPONSIVE / CATATAN TEKNIS

- Dua environment, HTTPS + HTTP, semua gagal DNS/connection reset pada 27 Nov 2026 05:59–06:12 +03.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Replika HANYA halaman catatan berisi fakta terverifikasi + anotasi "WAJIB diganti seluruhnya begitu observasi live berhasil" di index, spec dan laporan beda.
- JANGAN bangun hero, section atau footer apa pun dari snippet pencarian atau deskripsi daftar fase 2.
- JANGAN bangun subpage — kelima path TIDAK ADA yang termuat.
- Situs wajib diobservasi ulang live dari browser/jaringan lain begitu tersedia, dan seluruh build ini wajib diganti wholesale.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Loader | Load halaman | Situs tidak dapat dimuat sama sekali | delay preloader 2700ms (inline script DELAY=2700 di HTML mentah); animasi hero di-pause selama preloader (html.preloader-lock) | BELUM terverifikasi |
| 2 | Hero (headline/visual) | Load halaman | Tidak ada konten halaman yang termuat | Tidak ada | TIDAK ada |
| 3 | Animasi scroll-triggered | Scroll | Tidak ada konten halaman yang termuat | Tidak ada | TIDAK ada |
| 4 | Hover / interaksi | Hover | Tidak ada konten halaman yang termuat | Tidak ada | TIDAK ada |
| 5 | Dialog cookie muncul | Load halaman | Tidak ada konten halaman yang termuat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 1 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.