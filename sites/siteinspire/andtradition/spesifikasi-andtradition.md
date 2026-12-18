# Spesifikasi — Clearway 575 (clearway575.example)

- Situs: https://clearway575.example (tidak pernah dimuat)
- Batch: 193 (#964)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1 + Environment 2)
- Inspeksi terminal: DIBLOKIR — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 1 — "This site can’t be reached" (H1 halaman error Chrome, BUKAN heading situs)
- pricing.html: 1 — sama (halaman error Chrome)
- about.html: 1 — sama (halaman error Chrome)
- blog.html: 1 — sama (halaman error Chrome)
- contact.html: 1 — sama (halaman error Chrome)
- careers.html: 1 — sama (halaman error Chrome)

## Video per halaman (teramati di browser)
- Semua halaman: 0 video di halaman error; jumlah video situs tidak dapat ditentukan.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe di halaman error; jumlah iframe situs tidak dapat ditentukan.

## Gambar per halaman (teramati di browser)
- Semua halaman: 0 decoded, 0 pending, 0 tidak tersedia di halaman error; tidak ada gambar situs yang dimuat.

## Inspeksi Terminal — Nilai CSS Terukur
- Sumber: https://clearway575.example — dicek terminal 28 Nov 2026, curl HTTP 000, 0 byte, dua kali percobaan (termasuk 1 retry) — BELUM TERAMATI, terminal diblokir (koneksi gagal); tidak ada bypass, tidak ada proxy/cache/mirror yang dipakai.
- Jumlah mentah: BELUM TERAMATI (homepage tidak terdownload).
- Font: BELUM TERAMATI.
- Durasi & easing: BELUM TERAMATI.
- Layout & mobile: BELUM TERAMATI.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama — NOTE PAGE ONLY
- Situs TIDAK PERNAH dimuat di kedua environment browser. Environment 1 (22:40–22:44 +03): permintaan awal timeout, reload 1× juga timeout, dan percobaan langsung ke /about juga timeout — tab hanya menampilkan halaman error Chrome ("This site can’t be reached", ERR_TIMED_OUT). Ini kegagalan loading, bukan bot check; tidak ada konten situs yang terlihat. Sub-halaman lain tidak dicoba terpisah karena kegagalan identik di homepage dan /about.
- Environment 2 (22:45–22:52 +03): keenam URL gagal — homepage, /pricing, /about menampilkan "The connection was reset." (ERR_CONNECTION_RESET); /blog, /contact, /careers menampilkan "clearway575.example unexpectedly closed the connection." (ERR_CONNECTION_CLOSED). Tidak ada redirect di URL mana pun; setiap tab mempertahankan alamat yang diminta dengan tab title "clearway575.example".
- Tidak ada heading, copy, produk, harga, testimoni, detail footer, banner, video atau iframe dari situs yang bisa diobservasi.
- Semua 6 halaman dibangun sebagai catatan halaman error SAJA — tanpa homepage/sub-halaman yang dikarang. Kandidat wholesale replacement setelah observasi live berhasil.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: tidak ada yang dimuat — semua menampilkan halaman error Chrome seperti di atas. Tidak ada konten pricing/about/blog/contact/careers yang teramati.

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 2 | Gambar (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 3 | H1 (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 4 | Iframe (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 5 | Banner cookie/privasi (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 6 | Gerakan di homepage (situs tidak pernah dimuat) | BELUM TERAMATI (situs tidak pernah dimuat) | tidak tercatat | BELUM |
| 7 | Animasi di CSS | BELUM TERAMATI (terminal diblokir, koneksi gagal) | tidak tercatat | BELUM |
| 8 | Transition di CSS | BELUM TERAMATI (terminal diblokir, koneksi gagal) | tidak tercatat | BELUM |
| 9 | Halaman error Chrome | tidak tercatat (halaman error statis, bukan fakta timing) | tidak tercatat | BELUM |
| 10 | Gerakan di halaman error | tidak tercatat (halaman error statis, bukan fakta timing) | tidak tercatat | BELUM |
§8A counts: 10 baris (0V/10B/0X); sel Durasi/Easing terisi: 0/20.

## §12 Catatan lain
- Clearway 575 tidak dapat dijangkau di KEDUA environment (timeout + connection reset/closed) — dibangun sebagai NOTE PAGE ONLY (preseden Fundable, batch 158); kandidat wholesale replacement setelah observasi live berhasil.
- Tidak ada proxy, reader, cache atau mirror yang dipakai; alamat diberikan di penugasan dan tidak ada domain alternatif yang disubstitusi.
- H1 "This site can’t be reached" adalah H1 halaman error Chrome, bukan heading situs — dicatat di sini agar tidak disalahartikan sebagai H1 situs.
