# Prompt Final — Cinder Works Lab (batch 227, #1132)

Situs: https://cinderworkslab.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR).

## Ringkasan
- Situs TIDAK PERNAH termuat di kedua environment browser: Chrome hanya menampilkan halaman privacy-error ("Your connection is not private") — 3 tab di environment 1 + retry di environment 2, hasilnya identik. Peringatan sertifikat TIDAK dilewati.
- TIDAK ADA konten situs yang teramati (layout, logo, nav, H1 situs, harga, testimoni, kontak). Kelima sub-halaman TIDAK PERNAH dibuka.
- Keenam halaman build hanya mereplikasi halaman privacy-error Chrome (heading + teks peringatan + "Learn more about this warning" + tombol "Advanced"/"Reload", tab title "Privacy error").
- Kandidat wholesale-replacement. Video/iframe mentah tidak tercatat.

## Struktur halaman
- `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — semuanya halaman privacy-error Chrome yang sama (panel + catatan per halaman).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Halaman privacy-error Chrome di latar putih, segitiga peringatan merah: heading "Your connection is not private" (heading Chrome, BUKAN copy situs).
- Teks: "Attackers might be trying to steal your information from cinderworkslab.example (for example, passwords, messages or credit cards)."
- Tautan "Learn more about this warning"; tombol "Advanced" dan "Reload" (tidak diklik).
- Sequence PageDown/Home/reload tidak bisa dilakukan pada homepage live; reload tetap mengembalikan privacy error yang sama.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK PERNAH dibuka — bukan 404, bukan konten nyata; dibangun dengan halaman privacy-error yang sama + panel catatan per halaman.

## Media dan animasi — ringkasan
- Video: tidak tercatat. Iframe: tidak tercatat. Gambar mentah: tidak tercatat.
- Animasi terukur (terminal): BELUM TERAMATI — terminal diblokir (curl gagal).
- Gerakan teramati (browser): TIDAK ADA gerakan pada halaman error (satu layar statis).

## Warna dan tipografi (terukur dari terminal)
- BELUM TERAMATI — tidak ada file CSS yang bisa diambil (terminal diblokir).
- Warna halaman error (Chrome, bukan situs): latar putih; segitiga peringatan merah.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworkslab.example — dicek terminal 29 Nov 2026, homepage TIDAK TERDOWNLOAD (curl gagal — koneksi gagal, tidak ada file yang terbentuk).
- Font: BELUM TERAMATI (terminal diblokir).
- Warna token: BELUM TERAMATI (terminal diblokir).
- Durasi & easing: BELUM TERAMATI (terminal diblokir).
- Layout & mobile: BELUM TERAMATI (terminal diblokir).
- Raw: BELUM TERAMATI — tidak ada HTML mentah (konsisten dengan privacy error di kedua environment browser; TIDAK ADA bypass yang dicoba).
- Yang BELUM TERAMATI: SEMUA nilai — situs tidak pernah termuat; butuh koneksi valid/tepercaya atau sertifikat yang diperbaiki sebelum observasi bisa diulang.

## Catatan dan perbedaan
- **Kandidat wholesale-replacement:** seluruh situs dibangun hanya sebagai catatan error-page; ganti seluruh build bila observasi live berhasil; menunggu Moy.
- **Tab title:** "Privacy error" (homepage); sub-halaman tidak dibuka — build memakai "Privacy error" yang sama.
