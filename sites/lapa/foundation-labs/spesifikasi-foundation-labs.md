# SPESIFIKASI REPLIKA — Lumen Craft 97 (#746, Lapa, batch 150)

## 1. IDENTITAS
- Situs: Lumen Craft 97 — https://lumencraft97.example
- Nomor: #746 (fase 2 Lapa)
- Folder: `lapa/foundation-labs/`
- Judul tab: "Lumen Craft 97"
- Meta description (terminal): tidak tercatat di HTML mentah (tidak ada meta description di homepage).

## 2. RINGKASAN
Situs perpisahan/arsip Lumen Craft 97, Inc. — perusahaan teknologi yang membangun software untuk kreativitas, budaya dan commerce, aktif 2020–2026. Homepage hijau terang dengan teks hitam, satu H1 kalimat panjang huruf kecil, nav "[ NAV ]" (story, team, press, investors), dua aplikasi (Plinth 2021, Lasso 2024), satu eksperimen (Halo 2025), footer H2 "Lumen Craft 97, inc. 2020-2026". TIDAK ADA harga, cookie dialog, loader, atau video. Kelima sub-page semuanya halaman 404 hosting polos (H1 "This page doesn’t exist").

## 3. STRUKTUR NAVIGASI
- Header: logo empat bentuk geometris hitam di kiri atas (segitiga, lingkaran bercelah, lengkung, plus) — tanpa wordmark teks. Nav di kanan atas di bawah label "[ NAV ]", daftar vertikal: "story", "team", "press", "investors". TIDAK ADA tombol di header.
- Header TIDAK sticky/fixed — terlihat di atas, tidak terlihat setelah scroll ke footer (terverifikasi observasi).
- Footer: hanya H2 besar "Lumen Craft 97, inc. 2020-2026". TIDAK ADA link footer, copyright, alamat, email, atau sosial.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): latar hijau terang `--color-labs-green:#0f1` (= #00FF11), teks hitam `--color-labs-green-fg:#000`; kartu/artwork hitam; token lain di CSS: #0048ff, #31ff5b, #91ff31, #ffdd1e, #e44ce7, #7631ff (tidak dipakai di homepage yang teramati).
- Font (terminal): "Grid Sans" (sans) + "Grid Sans Mono" (mono). Tidak ada file woff2 yang dirujuk di HTML.
- Breakpoint (terminal): min-width 40rem / 48rem / 64rem / 80rem / 96rem (640/768/1024/1280/1536px); hover:hover.
- H1 (terminal, HTML mentah): class `max-w-[1170px] text-balance font-sans text-4xl font-normal tracking-tighter sm:text-5xl md:text-6xl xl:text-7xl` = 36px HP / 48px sm / 60px md / 72px xl. Ukuran teks lain di CSS: 125px, 208px (class utilitas xl:text-[125px] / xl:text-[208px]).
- Radius (terminal): 32px, 40px.

## 5. URUTAN SECTION HOMEPAGE
1. [ ABOUT ] — label "[ ABOUT ]", H1: "Lumen Craft 97, inc was a technology company building software for creativity, culture and commerce."
2. [ OUR APPS ] — grid 2 kolom (desktop): "Plinth" — "(2021)" — "The premier destination for onchain digital art."; "Lasso" — "(2024)" — "Your social sketchbook. Create. Share. Collect. Own." Kartu menampilkan artwork hitam-putih (dibangun sebagai panel berlabel, bukan gambar).
3. [ EXPERIMENTS ] — "Halo" — "(2025)" — "A prediction game for TV fanatics."
4. Footer — H2: "Lumen Craft 97, inc. 2020-2026".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun; tidak ada mata uang atau angka harga.
- Angka: tahun "2020-2026", "(2021)", "(2024)", "(2025)".

## 7. DETAIL HOMEPAGE
- Video: TIDAK ADA — 0 <video> di HTML mentah; tidak ada video teramati, tidak ada pesan error video.
- Cookie dialog: TIDAK ADA — 0 "cookie" di HTML mentah; tidak pernah tampil.
- Loader: TIDAK ADA — 0 "loader" di HTML mentah; halaman langsung tampil hijau terang.
- Gambar: 2 gambar pending di tepi bawah viewport pertama saat load pertama, lalu decoded saat di-scroll; tidak ada gambar rusak yang terlihat. Kartu app menampilkan artwork hitam-putih (dibangun sebagai panel berlabel).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | tidak terverifikasi |
| 2 | Header (sticky) | header tidak sticky/fixed (terverifikasi observasi); posisi tidak tercatat di CSS | tidak tercatat | terverifikasi |
| 3 | Nav link hover (opacity) | 150ms (transition:opacity .15s di CSS) | tidak tercatat | terverifikasi |
| 4 | H1 reveal | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Kartu app ([ OUR APPS ]) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Footer H2 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Gambar pending (2 gambar) | gambar pending teramati di browser (2 gambar di tepi bawah viewport pertama, lalu decoded saat di-scroll) | tidak tercatat | terverifikasi |
| 8 | Halaman 404 hosting | tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 10 | Video | 0 <video> di HTML mentah; tidak ada video teramati | tidak tercatat | tidak terverifikasi |

- §8A counts: 10 baris (3V/3B/4X); sel Durasi/Easing terisi: 6.

## 8. KOMPONEN & INTERAKSI
- Nav link hover: opacity 1 → 0.6 (transition opacity .15s, CSS).
- Tombol "Go back" di halaman 404: kembali ke halaman sebelumnya (history.back), fallback ke index.
- TIDAK ADA komponen lain yang teramati (tanpa form, tanpa tombol hero, tanpa dialog).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA halaman 404 hosting polos yang sama: judul tab "404: NOT_FOUND", H1 "This page doesn’t exist", teks "It may have been moved, removed, or never existed.", tombol "Go back", "404 NOT_FOUND", "VIEW DOCUMENTATION / COPY DEBUG PROMPT" di bawah. TIDAK ADA header, footer, nav, atau konten Lumen Craft 97. URL tetap seperti dimasukkan, tanpa redirect.
- Request ID hosting TIDAK dibangun — ID itu berubah tiap kunjungan, bukan konten situs. Dicatat sebagai panel catatan di build.

## 10. FOOTER
- Hanya H2 "Lumen Craft 97, inc. 2020-2026", teks besar di footer hijau. TIDAK ADA link, copyright, alamat, email, atau sosial.

## 11. ALUR PENGGUNA
- Homepage → scroll ke [ OUR APPS ] → [ EXPERIMENTS ] → footer. Nav story/team/press/investors tidak mengarah ke sub-page yang teramati (dibangun sebagai link "#").

## 12. YANG BELUM PASTI
- Penugasan pasti class utilitas 125px vs 208px di CSS untuk footer H2 tidak tercatat — footer dibangun dengan ukuran besar responsif (125px di xl) sebagai perkiraan visual, dicatat di sini.
- Meta description tidak ada di HTML mentah.
- Tujuan link nav story/team/press/investors tidak tercatat di laporan (tidak diklik).
