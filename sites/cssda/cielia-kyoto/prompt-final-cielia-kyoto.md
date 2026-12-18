# Prompt Final — Clearway Works (batch 237, #1184)

Situs: https://clearwayworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://clearwayworks.example — tanpa redirect — judul "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）".
- TIDAK ADA panel pemblokir (hanya "Attention" IE11 di bawah, setelah copyright — tidak menempel, tidak menutupi konten).
- Homepage dirender SEBAGIAN BESAR TANPA GAYA di browser (tautan biru vertikal, gambar gagal: hero 1500×844, pickup 660×354, footer 492×24).
- H1 "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）" SEEN. H2 "物件を探す", "シエリア新CM公開中", "ピックアップ", "Attention". Nav TOP/物件を探す/シエリアとは/資料請求/よくある質問/お問い合わせ/ご来場予約/会員登録（無料）/ログイン/Menu.
- 12 nama area pencarian (filter, bukan produk). TANPA harga/testimoni/kontak footer. Footer hanya "Copyright © KANDEN REALTY & DEVELOPMENT Co.,Ltd. All rights reserved."
- 0 video di listing (1 video mentah bg.mp4); 2 iframe YouTube + 2 tombol "動画を再生する" (iframe muncul hanya setelah scrolling).
- /pricing /blog /contact /careers 404 polos (H1 "Not Found"); /about H1 judul situs + H3 "About Clearway Works" (CIEL+IA, empat C, Comfortable/Community/Connected/Creativity, "PLAY FULL MOVIE").

## Struktur halaman
- `index.html` — homepage (header + H1 + hero tab + H2 "物件を探す" + H2 "シエリア新CM公開中" + H2 "ピックアップ" + footer + "Attention").
- `pricing.html` — 404 server polos.
- `about.html` — H1 judul situs + H3 "About Clearway Works" + 4 gaya hidup + "PLAY FULL MOVIE".
- `blog.html` — 404 server polos.
- `contact.html` — 404 server polos.
- `careers.html` — 404 server polos.
- `style.css` — gaya (putih, biru #0b318f).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Header tetap (logo Clearway Works + nav + Menu) + H1 + panel catatan render-tanpa-gaya + panel tab hero berlabel + ringkasan + H2 "物件を探す" + 12 area + H2 "シエリア新CM公開中" + 2 panel video berlabel + H2 "ピックアップ" + panel pickup berlabel.
- Footer navigasi + copyright + "Attention" (tombol "Show" + teks IE11).

## Sub-halaman
- /pricing, /blog, /contact, /careers: 404 server polos — H1 "Not Found" + "The requested URL /pricing (dst.) was not found on this server." + panel catatan. Judul tab "404 Not Found".
- /about: H1 judul situs + H3 "About Clearway Works" + ringkasan + 4 gaya hidup + panel video "PLAY FULL MOVIE" + panel catatan.

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (bg.mp4, autoplay loop muted). Iframe: 2 di listing (YouTube); 3 mentah (GTM + 2× iframeNews). Gambar: 21 `<img>` mentah; 3 gambar gagal.
- Animasi teramati browser: tidak ada gerakan autoplay yang dikonfirmasi; panel tab hero tetap di tab 3 dari 3; thumbnail iklan statis.

## Warna dan tipografi (terukur dari terminal)
- Token: #fff, #0b318f (biru, 163×), #403735, #c7c7c7. Font: "EB Garamond", YuGothic, YuMincho, "Noto Sans JP", Helvetica.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (.l-header) |.l-header position:fixed (terverifikasi di CSS) | tidak berlaku (tetap menempel) | Terverifikasi |
| 2 | 1 `<video>` di HTML mentah (bg.mp4, autoplay loop muted) | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 3 | 3 `<iframe>` di HTML mentah | 3 `<iframe>` di HTML mentah | 3 `<iframe>` di HTML mentah | Terverifikasi |
| 4 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 5 | Jumlah @clearwayworks di CSS | Hanya 2 @clearwayworks di CSS (animRipples, motionSwipe) | Hanya 2 @clearwayworks di CSS (animRipples, motionSwipe) | Terverifikasi |
| 6 | animRipples (daftar pickup) | 2.4s infinite (terukur di CSS) | cubic-bezier(0.075,0.82,0.165,1) | Terverifikasi |
| 7 | motionSwipe (indikator swipe) | 1s infinite alternate (terukur di CSS) | linear | Terverifikasi |
| 8 | Transisi umum di CSS |.4s /.2s /.3s (terukur di CSS) | ease | Terverifikasi |
| 9 | Nav overlay (.l-nav) | background-color 0.4s ease;.l-navInner all 0.4s ease-in-out (terukur di CSS) | ease-in-out | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwayworks.example — dicek terminal 29 Nov 2026, homepage 52.434 byte, CSS 1 file, 1.469.386 karakter (style.css 1.470.340 byte).
- Font: "EB Garamond", Times, serif; YuGothic, YuMincho, "Noto Sans JP"; Helvetica, Arial, sans-serif.
- Warna token: #fff (173×), #0b318f (biru, 163×), #403735 (37×), #c7c7c7 (24×), #323237, #359af7, #e6004d, #ff9103.
- Durasi & easing: hanya 2 @clearwayworks (animRipples, motionSwipe); animRipples 2.4s cubic-bezier(0.075,0.82,0.165,1) infinite; motionSwipe 1s linear 0s infinite alternate; transisi.4s (75×),.2s,.1s,.3s,.6s, 1s,.8s; easing tersering ease (91×); prefers-reduced-motion TIDAK ADA (0 aturan);.l-header position:fixed (z-index 100, height 136px desktop/80px/54px mobile);.l-nav position:fixed, transition background-color 0.4s ease;.l-navInner transition all 0.4s ease-in-out.
- Layout & mobile: container max-width 1199px / 770px;.l-header height 136px desktop, 80px, 54px mobile.
- Yang BELUM TERAMATI: desain homepage bergaya tidak dapat diverifikasi (render tanpa gaya di browser); tidak ada gerakan autoplay yang dikonfirmasi; iframe YouTube muncul di listing hanya setelah scrolling.
