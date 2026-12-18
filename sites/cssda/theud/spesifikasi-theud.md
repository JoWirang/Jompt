# Spesifikasi — Cinder Works Lab (batch 227, #1132)

Situs: https://cinderworkslab.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR).

## §1 Ringkasan
- Situs TIDAK PERNAH termuat di kedua environment browser: Chrome hanya menampilkan halaman privacy-error ("Your connection is not private") — 3 tab di environment 1 + retry di environment 2, hasilnya identik. Peringatan sertifikat/privacy TIDAK dilewati (tidak diklik "Advanced"), sesuai aturan tugas.
- TIDAK ADA konten situs yang teramati: layout, logo, navigasi, H1 situs, sub-copy, tombol, harga, testimoni, detail kontak — semuanya tidak tercatat.
- Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) TIDAK PERNAH dibuka — percobaan membukanya dihentikan sebelum navigasi karena homepage tidak pernah termuat.
- Keenam halaman build hanya mereplikasi halaman privacy-error Chrome yang terlihat (heading "Your connection is not private" + teks peringatan + tautan "Learn more about this warning" + tombol "Advanced"/"Reload", tab title "Privacy error").
- Kandidat wholesale-replacement: ganti seluruh build bila observasi live berhasil di kemudian hari.
- Video/iframe mentah: tidak tercatat (tidak ada HTML mentah yang bisa diambil).

## §2 Struktur halaman
- `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — semuanya halaman privacy-error Chrome yang sama (panel + catatan per halaman).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Halaman privacy-error Chrome di latar putih, segitiga peringatan merah: heading "Your connection is not private" (satu-satunya heading di halaman — heading Chrome, BUKAN copy situs).
- Teks: "Attackers might be trying to steal your information from cinderworkslab.example (for example, passwords, messages or credit cards)."
- Tautan "Learn more about this warning"; tombol "Advanced" dan "Reload" (tidak diklik).
- TIDAK ADA konten homepage situs yang terlihat; sequence PageDown-ke-footer, Home, dan reload tidak bisa dilakukan pada homepage live. Reload sekali via aksi reload browser tetap mengembalikan privacy error yang sama.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK PERNAH dibuka dan tidak teramati — bukan 404, bukan konten nyata. Masing-masing dibangun dengan halaman privacy-error yang sama + panel catatan per halaman.

## §5 Media dan animasi — ringkasan
- Video: tidak tercatat (situs tidak termuat). Iframe: tidak tercatat. Gambar mentah: tidak tercatat.
- Animasi terukur (terminal): BELUM TERAMATI — terminal diblokir (curl gagal, tidak ada file homepage yang terdownload).
- Gerakan teramati (browser): TIDAK ADA gerakan pada halaman error (satu layar statis).

## §6 Warna dan tipografi (terukur dari terminal)
- BELUM TERAMATI — tidak ada file CSS yang bisa diambil dari situs (terminal diblokir).
- Warna halaman error (Chrome, bukan situs): latar putih; segitiga peringatan merah.

## §7 Animasi — ringkasan
- BELUM TERAMATI — situs tidak pernah termuat; tidak ada nilai animasi yang bisa diambil dari terminal maupun browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi loader (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Transisi (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 3 | @cinderworkslab di CSS (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 4 | Elemen loader di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | `<video>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | `<iframe>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | `<img>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Header position (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | prefers-reduced-motion di CSS (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Gerakan lain teramati (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=0, B=10, X=0. Filled: 0/20.

## §9 Media
- Video: tidak tercatat (situs tidak termuat). Iframe: tidak tercatat. Gambar mentah: tidak tercatat (halaman error: 0 decoded, 0 pending, 0 unavailable).

## §10 Testimoni
- TIDAK ADA testimoni yang teramati — situs tidak pernah termuat.

## §11 Harga
- TIDAK ADA harga yang teramati — situs tidak pernah termuat.

## §12 Catatan dan perbedaan
- **Kandidat wholesale-replacement:** seluruh situs (homepage + 5 sub-halaman) dibangun hanya sebagai catatan error-page. Ganti seluruh build bila observasi live berhasil — situs butuh koneksi valid/tepercaya atau sertifikat yang diperbaiki sebelum observasi bisa diulang.
- **Terminal diblokir:** curl ke https://cinderworkslab.example gagal (tidak ada file homepage yang terdownload) — konsisten dengan privacy error di browser; TIDAK ADA bypass yang dicoba.
- **Tab title:** "Privacy error" di homepage (final URL chrome-error://chromewebdata/); sub-halaman tidak dibuka sehingga tab title-nya tidak tercatat — build memakai "Privacy error" yang sama.
- **§8A counts:** V=0, B=10, X=0. Filled: 0/20.
