# Spesifikasi — Cinder Works 78 (batch 209, #1041)

Situs: https://cinderworks78.example — studio portfolio (OnePageLove).
Sumber: laporan inspeksi visual batch 209 (`inspeksi-visual-batch209-2026-11-28.md`, bagian #1041).

## §1 Ringkasan
NOTE PAGE ONLY. Situs tidak bisa diakses di KEDUA environment observasi (Env 1 ERR_TIMED_OUT semua 6 URL; Env 2 ERR_CONNECTION_CLOSED semua 6 URL, termasuk fresh-tab retries). Tidak ada konten homepage atau sub-halaman, heading, copy, produk, harga, testimoni, footer, video atau iframe yang teramati. Build hanya halaman catatan fakta terverifikasi (teks error browser yang teramati), tanpa homepage yang dikarang. Butuh build pengganti penuh kalau observasi live berhasil (seperti Fundable, batch 158).

## §2 Struktur halaman
- `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — keenamnya halaman catatan yang sama: TANPA H1, judul halaman, panel catatan (error Env 1 + Env 2, URL yang dituju, tab title "cinderworks78.example", alamat chrome-error://chromewebdata/), dan catatan "needs a full replacement build".
- Judul tab: "Cinder Works 78" (index), "Cinder Works 78 — Pricing / About / Blog / Contact / Careers" (sub-halaman). Judul tab browser saat observasi: "cinderworks78.example" di semua halaman.
- Tidak ada panel pemblokir dari situs (situs tidak pernah termuat); tidak ada scrolling yang mungkin.

## §3 Homepage — top dan hero
Tidak teramati. Satu-satunya heading yang terlihat adalah H1 halaman error browser, "This site can't be reached" — BUKAN heading Cinder Works 78, tidak dibangun sebagai H1.

## §4 Homepage — fitur, platform, keamanan, langkah
Tidak teramati — situs tidak pernah termuat.

## §5 Homepage — CTA dan footer
Tidak teramati — situs tidak pernah termuat. Footer build hanya menulis "Cinder Works 78 — note page only (batch 209). Site unreachable in both environments, 29 Nov 2026."

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — semuanya gagal koneksi di kedua environment (bukan halaman 404, bukan halaman nyata). Tidak ada H1 dan tidak ada copy situs di halaman mana pun.

## §7 Warna dan tipografi (terukur dari terminal)
Tidak terukur — terminal diblokir (curl HTTP 000, 0 byte, setelah 1 retry). Build memakai halaman catatan polos putih/hitam netral.

## §8 Animasi — ringkasan
Tidak ada animasi situs yang teramati — situs tidak pernah termuat di kedua environment.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Homepage tidak pernah termuat (Env 1 ERR_TIMED_OUT, Env 2 ERR_CONNECTION_CLOSED) | tidak pernah termuat (gagal di kedua environment, setelah reload) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | /pricing tidak pernah termuat (Env 1 timeout, Env 2 connection closed) | tidak pernah termuat (gagal di kedua environment) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | /about tidak pernah termuat (Env 1 timeout, Env 2 connection closed) | tidak pernah termuat (gagal di kedua environment) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | /blog tidak pernah termuat (Env 1 timeout, Env 2 connection closed) | tidak pernah termuat (gagal di kedua environment) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | /contact tidak pernah termuat (Env 1 timeout, Env 2 connection closed) | tidak pernah termuat (gagal di kedua environment) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | /careers tidak pernah termuat (Env 1 timeout, Env 2 connection closed) | tidak pernah termuat (gagal di kedua environment) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Reload homepage gagal juga (Env 1 timeout, Env 2 connection closed) | tidak pernah termuat (reload gagal di kedua environment) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Tidak ada panel pemblokir dari situs yang teramati | tidak tercatat (situs tidak pernah termuat) | tidak tercatat | Terverifikasi |
| 9 | Tidak ada elemen loader situs yang teramati | tidak tercatat (situs tidak pernah termuat) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada video / iframe situs yang teramati | tidak tercatat (listing tidak pernah termuat) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## §9 Media
- Video: tidak teramati (listing tidak pernah termuat).
- Iframe: tidak teramati (listing tidak pernah termuat).
- Gambar: tidak teramati; 0 elemen img di build.

## §10 Responsif
Tidak terukur — situs tidak pernah termuat. Build halaman catatan 1 kolom, max-width 860px.

## §11 Catatan teknis
- Terminal DIBLOKIR: curl homepage HTTP 000, 0 byte, dua kali percobaan (retry 1x sesuai panduan) — tidak ada file CSS yang bisa diambil, tidak ada nilai CSS terukur.
- Raw: tidak ada HTML mentah (0 byte); 0 `<video>`; 0 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Cinder Works 78 tidak bisa diakses di KEDUA environment (Env 1 ERR_TIMED_OUT, Env 2 ERR_CONNECTION_CLOSED) — build hanya halaman catatan fakta terverifikasi; butuh build pengganti penuh kalau observasi live berhasil.
- Error browser "This site can't be reached" dicatat sebagai teks error browser, bukan sebagai H1 situs.
