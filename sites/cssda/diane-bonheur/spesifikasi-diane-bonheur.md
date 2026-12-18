# Spesifikasi — Ridgeline 26 (batch 236, #1180)

- Situs: https://ridgeline26.example
- URL akhir homepage: https://ridgeline26.example (https://ridgeline26.example redirect ke versi www). Judul tab: ダイアンボヌール（Ridgeline 26）| 髪に満ちる17種のボタニカルエナジー
- Observasi visual: 29 Nov 2026. Inspeksi terminal: 29 Nov 2026 (OK; CSS awalnya 404 karena base URL salah — dikoreksi).

## §1 Panel pemblokir
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang terlihat kapan pun di homepage atau di sub-halaman mana pun. Tidak ada teks panel pemblokir untuk dikutip, tidak ada yang tetap menempel sebagai panel pemblokir, dan tidak ada yang ditutup.
- Satu-satunya elemen persisten adalah header situs (yang tetap di atas saat scrolling), grafik tanaman/merambat tipis di tepi kiri, dan lencana awards/CSSDA serta pita di kanan/bawah-kanan yang tetap terlihat di semua langkah scroll.
- Pengguliran dalam langkah ~0,7 layar bekerja mulus dari atas ke footer dalam sekitar delapan langkah; scroll lebih lanjut di footer tidak mengubah apa-apa. Menekan Home satu kali mengembalikan halaman ke atas. Tidak ada halaman bot-challenge yang muncul.

## §2 URL akhir dan judul tab
- Homepage: https://ridgeline26.example — ダイアンボヌール（Ridgeline 26）| 髪に満ちる17種のボタニカルエナジー
- /pricing: https://ridgeline26.example tanpa redirect — "404 Not Found".
- /about: https://ridgeline26.example tanpa redirect — "404 Not Found".
- /blog: https://ridgeline26.example tanpa redirect — "404 Not Found".
- /contact: https://ridgeline26.example tanpa redirect — "404 Not Found".
- /careers: https://ridgeline26.example tanpa redirect — "404 Not Found".
- Setiap sub-halaman dicoba ulang satu kali via URL langsung dan mengembalikan hasil 404 yang sama.

## §3 Homepage
- Bagian atas: pada pemuatan pertama viewport adalah layar pink pucat polos dengan hanya teks/logo terpusat "Ridgeline 26" yang terlihat; gambar hero besar (1904 × 1131) masih dimuat/pending dan tidak ada foto yang terlihat. Navigasi header yang lalu terlihat: ABOUT, LINE UP, MOVIE, JOURNAL, EC SITE, SEARCH, dan MENU, dengan logo Ridgeline 26 di kiri.
- H1: listing-only — listing halaman menunjukkan satu heading level-1 yang hanya berisi gambar/tautan logo, tanpa teks H1 yang terlihat. Tidak ada teks H1 yang SEEN. (Di HTML mentah terdapat 2 elemen <h1>, keduanya berisi tautan/gambar logo tanpa teks — lihat §12.)
- Ringkasan laporan: salinan pengantar menyajikan Ridgeline 26 sebagai merek perawatan rambut/tubuh yang dibangun di sekitar 17 bahan botani dan gagasan menghubungkan produsen, pembuat, dan pengguna ke kebahagiaan; salinan menjelaskan filosofi perawatan merek dan asal produknya. Tidak ada paragraf panjang yang dikutip.
- Heading dalam urutan halaman: H1 — tautan/gambar logo, tanpa teks — listing-only; H2 "産地と作り手と私を、" (SEEN); H2 "幸せにつなぐもの。" (SEEN); H2 "JOURNAL" (SEEN). Label bagian lain yang terlihat sebagai teks generik (bukan heading di listing) termasuk ABOUT, LINE UP, MOVIE, dan Maison de Ridgeline 26.
- Produk/layanan unggulan — nama persis seperti yang ditampilkan, TANPA harga yang ditampilkan di mana pun di homepage: "Curious George" / "おさるのジョージ" (kolaborasi [NEW]), シャンプー, トリートメント, ボディウォッシュ, ボディミルク, ヘアオイル, ヘアミルク, ハンドクリーム, バスソルト, ボディスクラブ, グラッセ, dan yang dikelompokkan "シャンプー & トリートメント". Setiap ubin/tautan hanya membawa "詳細をみる ." (lihat detail); tidak ada harga produk yang terlihat di listing atau di screenshot mana pun. Bagian MOVIE ada tetapi area player yang tertanam adalah persegi hitam.
- Nama testimoni: tidak ada — tidak ada bagian testimoni atau nama testimoni yang terlihat, dan tidak ada teks testimoni yang dikutip.
- Footer: tidak ada alamat email, nomor telepon, atau alamat pos yang ditampilkan. Footer hanya menampilkan tautan gambar sosial tanpa nama (Instagram, X, dan YouTube), tautan termasuk 企業情報, プライバシーポリシー, dan お問い合わせ, serta string persis "Copyright © NatureLab. Co., Ltd. All Rights Reserved."
- Video/iframe (listing halaman): 0 elemen <video>, 1 iframe (di bagian MOVIE).
- Gerakan/animasi: layar loading pink pucat dengan logo Ridgeline 26 muncul pada pemuatan pertama dan lagi setelah reload; gambar/area hero berubah antar tampilan — setelah Home, slide hero Curious George kuning sebagian terlihat di atas, menunjukkan hero/karusel yang berubah, tetapi tidak ada timing, durasi, atau interval autoplay yang diukur. Header tetap di atas selama scrolling.
- Kegagalan pemuatan: gambar hero pending pada pemuatan pertama dan saat reload dan tidak terlihat sebagai foto yang selesai; selama scrolling beberapa gambar produk/JOURNAL dilaporkan pending (sampai 7 pending dalam satu tampilan) dan beberapa ubin tampak kosong/putih; setelah Home, satu gambar dilaporkan tidak tersedia di (0, 70), ukuran 1904 × 16, dengan ikon gambar rusak di kiri atas; area iframe MOVIE tetap hitam tanpa thumbnail atau kontrol putar yang terlihat.
- Varian setelah reload: reload satu kali mengembalikan layar loading pink pucat yang sama dengan logo Ridgeline 26, URL akhir yang sama (https://ridgeline26.example), dan judul tab yang sama; gambar hero lagi-lagi pending (1904 × 1131 di 0, 70) dan header/navigasi belum terlihat di screenshot segera setelah reload.

## §4 Sub-halaman (bagian atas saja)
- Kelima sub-halaman mengembalikan halaman error server polos yang sama, jadi tidak ada H1 situs, salinan atas, atau fakta kunci yang dapat diamati untuk satu pun dari mereka. Satu-satunya heading di masing-masing adalah heading error server:
- /pricing — H1 (error server): "Not Found". Salinan atas: "The requested URL /pricing was not found on this server."
- /about — H1 (error server): "Not Found". Salinan atas: "The requested URL /about was not found on this server."
- /blog — H1 (error server): "Not Found". Salinan atas: "The requested URL /blog was not found on this server."
- /contact — H1 (error server): "Not Found". Salinan atas: "The requested URL /contact was not found on this server."
- /careers — H1 (error server): "Not Found". Salinan atas: "The requested URL /careers was not found on this server."
- Tidak ada konten situs, pricing, about, blog, contact, atau careers yang terlihat di bagian atas mana pun, di kedua percobaan.

## §5 Ringkasan kegagalan
- Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) tidak dapat diamati di luar halaman error 404 mereka; masing-masing mengembalikan "404 Not Found" / "The requested URL … was not found on this server" baik pada percobaan pertama maupun satu retry, jadi H1, salinan atas, dan fakta kunci yang dimaksud tidak ada di URL itu seperti yang dikunjungi.
- Foto hero homepage tidak dapat diamati sepenuhnya: foto masih dimuat/pending pada pemuatan pertama dan setelah reload, dan hanya layar loading pink dan, setelah Home, sebagian slide Curious George kuning yang terlihat.
- Judul item JOURNAL tidak dapat dibaca: tiga tautan JOURNAL di listing hanya membawa gambar, tanpa teks, dan gambarnya tidak terbaca jelas di screenshot.
- Tidak ada harga, testimoni, atau detail kontak footer yang dapat diamati, karena tidak ada yang ditampilkan di homepage seperti yang dikunjungi.
- Konten iframe MOVIE tidak dapat diamati: iframe hanya tampak sebagai persegi hitam dan tidak diputar, sesuai instruksi.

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

## §12 Catatan lain
- Terminal OK: homepage 45.880 byte, HTTP 200. CSS 9 file berhasil diunduh dari host www (121.138 karakter). Unduhan pertama mengembalikan 404 untuk semua 13 href CSS karena skrip menyelesaikan URL relatif terhadap host tanpa-www (https://ridgeline26.example mengembalikan 404, sedangkan https://ridgeline26.example mengembalikan 200) — dikoreksi dengan base URL final (bukan bypass). Href ke-13 (cssdesignawards badge) mengembalikan 502 dan tidak dipakai.
- H1 mentah ×2, keduanya berisi tautan/gambar logo tanpa teks: <h1 sp> dengan tautan class="header_logo" (logo mobile) dan <h1 class="header_logo" pc> dengan tautan class="header_logo" (logo desktop). <title> ダイアンボヌール（Ridgeline 26）| 髪に満ちる17種のボタニカルエナジー. Video mentah 1 (#vp_video, poster ./img/kv.png, controls, controlslist="nodownload") vs 0 di listing browser — beda mentah-vs-browser dicatat di sini, menunggu keputusan Moy. Iframe mentah 3 (GTM noscript tersembunyi, yjtag 1×1, YouTube embed gtYilxEI4T0) vs 1 di listing browser (MOVIE) — beda mentah-vs-browser dicatat di sini, menunggu keputusan Moy.
- Font (terukur): din-condensed, Yu Gothic, Yu Mincho, Montserrat, Playfair Display. Warna token: #f5dadf (pink pucat, 34×), #e60e97 (pink panas, 8×), #191919, #2f1809, #d7ebeb.
- Keyframes: hanya rotater1, dan hanya dalam bentuk vendor-prefixed (@-moz-keyframes / @-webkit-keyframes / @-o-keyframes / @-ms-keyframes); tidak ada @keyframes tanpa prefix. Animasi terukur: rotater1 0.5s ease-in-out 0s infinite alternate.
- Transisi terukur: .3s/.4s/.5s; all 500ms–4000ms cubic-bezier(.190,1.000,.220,1.000) / cubic-bezier(1.000,0.000,0.000,1.000) / cubic-bezier(.010,.410,.060,1.010); opacity .5s ease; max-height .5s ease-in-out.
- Aturan position terverifikasi: .scrollarea (fixed), .header_bg (fixed), .header_logo (fixed), .menu_area_pc (fixed), .menu_area (fixed), .menu_button (fixed), .menu_lines (fixed), .vclose (fixed), .loader (fixed), .jpenf (fixed).
- prefers-reduced-motion: TIDAK ADA (0 aturan) di CSS.
- H1 homepage dibangun sebagai <h1> berisi tautan logo tanpa teks (seperti di listing); panel catatan menjelaskan bahwa H1 live hanya berisi gambar/tautan logo tanpa teks.
- Layar loading dibangun sebagai panel pink pucat berlabel di atas homepage (bukan overlay menempel), karena overlay tetap akan menutupi replika; §8A R1 merujuk pada CSS situs live (.loader position:fixed).
- Judul item JOURNAL tidak dibangun (hanya gambar tanpa teks di listing, tidak terbaca di screenshot) — dibangun sebagai area berlabel kosong.
