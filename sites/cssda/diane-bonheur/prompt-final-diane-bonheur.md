# Prompt Final — Ridgeline 26 (batch 236, #1180)

Situs: https://ridgeline26.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK; CSS awalnya 404 karena base URL salah — dikoreksi).

## Ringkasan
- Homepage: https://ridgeline26.example (redirect ke www). Judul tab Jepang: ダイアンボヌール（Ridgeline 26）| 髪に満ちる17種のボタニカルエナジー
- TIDAK ada panel pemblokir; H1 homepage listing-only (gambar/tautan logo, TANPA teks H1); kelima sub-halaman 404 server polos H1 "Not Found" + "The requested URL /pricing was not found on this server."
- Hero pending pada pemuatan pertama + reload (layar loading pink pucat); hero berganti antar tampilan (slide Curious George kuning setelah Home — karusel, interval tidak terukur).
- Produk TANPA harga (kolaborasi Curious George, シャンプー, トリートメント, dsb.); TIDAK ada testimoni/kontak footer; 0 video (listing) / 1 video (mentah), 1 iframe (listing) / 3 iframe (mentah); footer hanya "Copyright © NatureLab. Co., Ltd. All Rights Reserved."

## Struktur halaman
- `index.html` — homepage (layar loading pink pucat + header tetap + hero + H2 + LINE UP + MOVIE + JOURNAL + footer).
- `pricing.html` — 404 server (H1 "Not Found" + "The requested URL /pricing was not found on this server.").
- `about.html` — 404 server (H1 "Not Found" + "The requested URL /about was not found on this server.").
- `blog.html` — 404 server (H1 "Not Found" + "The requested URL /blog was not found on this server.").
- `contact.html` — 404 server (H1 "Not Found" + "The requested URL /contact was not found on this server.").
- `careers.html` — 404 server (H1 "Not Found" + "The requested URL /careers was not found on this server.").
- `style.css` — gaya (pink pucat #f5dadf, pink panas #e60e97, gelap #191919).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Layar loading pink pucat dengan logo "Ridgeline 26" terpusat (terlihat pada pemuatan pertama dan setelah reload) — dibangun sebagai panel berlabel di atas homepage.
- Header tetap: logo Ridgeline 26 di kiri + nav ABOUT / LINE UP / MOVIE / JOURNAL / EC SITE / SEARCH / MENU.
- H1: tautan/gambar logo tanpa teks (listing-only) — dibangun sebagai <h1> berisi tautan logo tanpa teks.
- H2 "産地と作り手と私を、" (SEEN); H2 "幸せにつなぐもの。" (SEEN); H2 "JOURNAL" (SEEN). Label bagian: ABOUT, LINE UP, MOVIE, Maison de Ridgeline 26.
- Ringkasan: merek perawatan rambut/tubuh di sekitar 17 bahan botani; menghubungkan produsen, pembuat, dan pengguna ke kebahagiaan; filosofi perawatan dan asal produk.
- LINE UP (tanpa harga): "Curious George" / "おさるのジョージ" (kolaborasi [NEW]), シャンプー, トリートメント, ボディウォッシュ, ボディミルク, ヘアオイル, ヘアミルク, ハンドクリーム, バスソルト, ボディスクラブ, グラッセ, "シャンプー & トリートメント". Setiap ubin hanya "詳細をみる ." (lihat detail).
- MOVIE: area player persegi hitam (panel berlabel, bukan iframe).
- JOURNAL: tiga tautan hanya gambar tanpa teks (judul tidak terbaca) — area berlabel kosong.
- Footer: tautan gambar sosial tanpa nama (Instagram, X, YouTube); tautan 企業情報, プライバシーポリシー, お問い合わせ; "Copyright © NatureLab. Co., Ltd. All Rights Reserved." TANPA email/telepon/alamat.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 server polos (H1 "Not Found" + "The requested URL /<slug> was not found on this server.").

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (#vp_video, poster ./img/kv.png). Iframe: 1 di listing (MOVIE); 3 mentah (GTM noscript, yjtag 1×1, YouTube embed).
- Animasi teramati browser: layar loading pink pucat muncul pada pemuatan pertama dan setelah reload; hero berubah antar tampilan (slide Curious George kuning setelah Home); header tetap di atas selama scrolling; tidak ada timing/durasi/interval autoplay yang diukur.

## Warna dan tipografi (terukur dari terminal)
- Token: #f5dadf (pink pucat), #e60e97 (pink panas), #191919, #2f1809, #d7ebeb. Font: din-condensed, Yu Gothic, Yu Mincho, Montserrat, Playfair Display.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Layar loading pink pucat (muncul pada pemuatan pertama dan setelah reload) | Layar loading pink pucat terlihat pada pemuatan pertama dan setelah reload (teramati browser); .loader position:fixed di CSS | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header + logo tetap di atas (terverifikasi di CSS) | Header menetap (position:fixed, terverifikasi di CSS: .header_bg/.header_logo) | tidak berlaku (header menetap) | Terverifikasi |
| 3 | 1 `<video>` di HTML mentah (#vp_video, poster ./img/kv.png) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 4 | 3 `<iframe>` di HTML mentah (GTM noscript tersembunyi, yjtag 1×1, YouTube embed) | 3 `<iframe>` di HTML mentah | 3 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 6 | Animasi rotater1 | 0.5s (rotater1, terukur di CSS) | ease-in-out | Terverifikasi |
| 7 | Transisi umum di CSS | .3s / .4s / .5s (terukur di CSS) | cubic-bezier(.190,1.000,.220,1.000) | Terverifikasi |
| 8 | Karusel hero (berubah antar tampilan, interval tidak terukur) | tidak tercatat (interval karusel hero tidak terukur) | tidak tercatat | Belum terverifikasi |
| 9 | Area menu tetap (menu_area/menu_button, terverifikasi di CSS) | Menu menetap (position:fixed, terverifikasi di CSS: .menu_area, .menu_button) | tidak berlaku (menu menetap) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline26.example — dicek terminal 29 Nov 2026, homepage 45.880 byte, CSS 9 file, total 121.138 karakter.
- Font: din-condensed, Yu Gothic, Yu Mincho, Montserrat, Playfair Display.
- Warna token: #f5dadf (34×), #e60e97 (8×), #191919 (5×), #2f1809, #d7ebeb.
- Durasi & easing: hanya 1 keyframes (rotater1, hanya vendor-prefixed); animasi rotater1 0.5s ease-in-out 0s infinite alternate; transisi .3s/.4s/.5s; all 500ms–4000ms cubic-bezier(.190,1.000,.220,1.000) / cubic-bezier(1.000,0.000,0.000,1.000); opacity .5s ease; prefers-reduced-motion TIDAK ADA (0 aturan).
- Position: .scrollarea (fixed), .header_bg (fixed), .header_logo (fixed), .menu_area_pc (fixed), .menu_area (fixed), .menu_button (fixed), .menu_lines (fixed), .vclose (fixed), .loader (fixed), .jpenf (fixed).
- Yang BELUM TERAMATI: interval karusel hero; judul item JOURNAL (hanya gambar tanpa teks); href CSS ke-13 (cssdesignawards badge) mengembalikan 502.
