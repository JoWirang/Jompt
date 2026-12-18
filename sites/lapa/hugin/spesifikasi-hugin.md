# SPESIFIKASI REPLIKA — Meridian Studio 15 (#840, Lapa, batch 168)

## 1. IDENTITAS
- Situs: Meridian Studio 15 — https://meridianstudio15.example
- Nomor: #840 (fase 2 Lapa)
- Folder: `lapa/Meridian Studio 15/`
- Judul tab semua halaman: "404: NOT_FOUND"

## 2. RINGKASAN
**NOTE PAGE ONLY.** Situs Meridian Studio 15 sepenuhnya down saat observasi visual live 28 Nov 2026 (13:58–13:59 +03) — keenam URL menampilkan halaman error Vercel yang sama, sehingga tidak ada konten homepage, footer, harga, atau konten situs lain yang bisa diamati. Build ini hanya mereplikasi halaman error tersebut + panel catatan; kandidat wholesale-replacement begitu observasi live situs asli berhasil.

## 3. STRUKTUR NAVIGASI
- Tidak ada header/footer/navigasi situs — hanya halaman error: H1, satu baris teks, kode error, tiga link ("Go back", "VIEW DOCUMENTATION", "COPY DEBUG PROMPT").

## 4. WARNA & TIPOGRAFI
- Warna: latar putih polos, teks hitam; "404 DEPLOYMENT_NOT_FOUND" tebal putih (teks putih di halaman error Vercel — di build ini ditampilkan tebal hitam agar terbaca di latar putih).
- Tipografi: tidak ada nilai CSS terukur — inspeksi terminal diblokir (lihat §12).

## 5. URUTAN SECTION HOMEPAGE
1. Halaman error: H1 "This page doesn’t exist"; "It may have been moved, removed, or never existed."; "404 DEPLOYMENT_NOT_FOUND"; link "Go back", "VIEW DOCUMENTATION", "COPY DEBUG PROMPT". Panel catatan (lihat §7).

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA.
- Statistik: TIDAK ADA.

## 7. DETAIL HOMEPAGE
- H1 (1): "This page doesn’t exist". H2: tidak ada.
- Teks pendek: "It may have been moved, removed, or never existed."; "404 DEPLOYMENT_NOT_FOUND"; "Go back"; "VIEW DOCUMENTATION"; "COPY DEBUG PROMPT".
- Halaman pendek, statis, sebagian besar kosong putih; scroll tidak berpengaruh (tidak ada konten scrollable, tidak ada footer yang tercapai).
- Gambar: 0 decoded / 0 pending / 0 unavailable — tidak ada gambar.
- Cookie banner: TIDAK ADA. Video/iframe: TIDAK ADA. Harga: TIDAK ADA. Testimoni: TIDAK ADA. Animasi/gerakan: TIDAK ADA.
- Request ID per kunjungan TIDAK dibangun (berbeda tiap kunjungan; lihat §12).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Error page saat load pertama | halaman error statis; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Animasi/gerakan | tidak ada animasi/gerakan yang terlihat; halaman error statis (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Efek scroll | scroll tanpa efek terlihat; halaman pendek tanpa konten scrollable; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Reload | error yang sama setelah reload; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Inspeksi terminal | terminal diblokir (curl 404, DEPLOYMENT_NOT_FOUND); tidak ada nilai CSS terukur | tidak tercatat | BELUM terverifikasi |
| 6 | Gambar | 0 decoded / 0 pending / 0 unavailable; tidak ada gambar; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Video/iframe | tidak ada video/iframe; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Cookie banner | tidak ada cookie banner; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak ada footer yang tercapai; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Request ID per kunjungan | request ID berbeda tiap kunjungan (iad1::…); nilai per kunjungan tidak dibangun | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Link: "Go back", "VIEW DOCUMENTATION", "COPY DEBUG PROMPT" (statis, mengarah ke index.html di build).
- Tidak ada komponen lain.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUA menampilkan halaman error yang sama persis (title "404: NOT_FOUND", H1 "This page doesn’t exist", "404 DEPLOYMENT_NOT_FOUND"). Tanpa redirect. Tanpa konten lain.
- Request ID per kunjungan (TIDAK dibangun): /pricing iad1::8wc4k-1795863556726-ac15d48e73d2; /about iad1::ncf4x-1795863561159-5f5e3c5dc7b1; /blog iad1::x2qmq-1795863563822-6f2f7b2a51e3; /contact iad1::sg5cf-1795863566855-d4f9ca4ecbf0; /careers iad1::pjjp4-1795863569630-cbaeebbaddb3. Request ID homepage tidak tercatat dalam laporan.

## 10. FOOTER
- Tidak ada footer.

## 11. ALUR PENGGUNA
- Semua 6 URL → halaman error yang sama; tanpa redirect.

## 12. YANG BELUM PASTI
- Inspeksi terminal: homepage hanya 107 byte teks polos "The deployment could not be found on Vercel. DEPLOYMENT_NOT_FOUND sfo1::…" — terminal-blocked, BELUM TERAMATI, tanpa bypass. Tidak ada file CSS yang bisa diunduh; tidak ada nilai CSS terukur.
- Konten situs Meridian Studio 15 yang sebenarnya tidak diketahui — build ini note page only, kandidat wholesale-replacement.
