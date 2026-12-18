# Spesifikasi — Clearway Works (batch 237, #1184)

Situs: https://clearwayworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://clearwayworks.example — tanpa redirect — judul "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di homepage pada pemuatan pertama, saat scrolling, setelah Home, setelah reload, di /about, atau di halaman 404 mana pun. Satu-satunya elemen seperti panel ada di paling bawah homepage, setelah baris copyright: tombol "Show", heading "Attention", dan teks "本サイトは、Internet Explorer 11（以下IE11）での閲覧を推奨しておりません。IE11で閲覧いただいた場合、ページが正しく表示されないことがございます。IE11以外のブラウザでの閲覧を推奨いたします。" Elemen itu tidak menempel di viewport, tidak menutupi konten apa pun, tidak ada di atas, dan tidak pernah ditutup.
- Homepage dirender SEBAGIAN BESAR TANPA GAYA di browser ini: latar putih polos, tautan bergaris bawah biru dalam daftar vertikal, scrollbar horizontal, gambar gagal (hero 1500×844, pickup 660×354, footer 492×24). Tidak ada header bergaya dan tidak ada foto hero yang terlihat di screenshot atas; hero diwakili di listing oleh panel tab (3 dari 3) dan tab 1–3.
- H1 teks persis: "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）" — SEEN, sebagai teks tautan biru besar di atas, dan di listing.
- H2: "物件を探す" — SEEN; "シエリア新CM公開中" — SEEN; "ピックアップ" — SEEN; "Attention" — SEEN, di paling bawah.
- Nav: TOP, 物件を探す, シエリアとは, 資料請求, よくある質問, お問い合わせ, ご来場予約, 会員登録（無料）, ログイン, Menu.
- Nama area pencarian (12, filter BUKAN produk): 大阪市内, 大阪市外, 兵庫県, 京都府, 奈良県, 滋賀県, 和歌山県, 首都圏, 九州, 四国, 中国, 東海.
- TANPA harga/testimoni/kontak footer. Footer hanya "Copyright © KANDEN REALTY & DEVELOPMENT Co.,Ltd. All rights reserved."
- 0 elemen `<video>` di listing; 2 iframe YouTube ("続・幸せのシ、シエリア 「シエリア西大寺 桜彩の街」篇 30秒" + "続・幸せのシ、シエリア 「シエリアタワー中之島」篇 30秒"), 2 tombol "動画を再生する"; iframe muncul di listing hanya setelah scrolling ke bawah (tidak segera setelah reload).
- /pricing /blog /contact /careers 404 server polos (H1 "Not Found"); /about → /about/ H1 judul situs SEEN, H3 "About Clearway Works" (CIEL+IA, logo empat C, empat gaya hidup Comfortable/Community/Connected/Creativity, tombol "PLAY FULL MOVIE" + iframe YouTube).

## §2 Struktur halaman
- `index.html` — homepage (header + H1 + hero tab + H2 "物件を探す" + H2 "シエリア新CM公開中" + H2 "ピックアップ" + footer + "Attention").
- `pricing.html` — 404 server polos (H1 "Not Found" + "The requested URL /pricing was not found on this server."; judul "404 Not Found").
- `about.html` — H1 judul situs SEEN + H3 "About Clearway Works" + 4 gaya hidup + "PLAY FULL MOVIE".
- `blog.html` — 404 server polos (H1 "Not Found" + "The requested URL /blog was not found on this server.").
- `contact.html` — 404 server polos (H1 "Not Found" + "The requested URL /contact was not found on this server.").
- `careers.html` — 404 server polos (H1 "Not Found" + "The requested URL /careers was not found on this server.").
- `style.css` — gaya (putih, biru #0b318f; token terukur dari terminal).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: nav TOP, 物件を探す, シエリアとは, 資料請求, よくある質問, お問い合わせ, ご来場予約, 会員登録（無料）, ログイン, Menu. (Header dirender tanpa gaya di browser; di CSS situs.l-header position:fixed.)
- H1 "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）" SEEN sebagai teks tautan biru besar.
- Ringkasan: hero mempromosikan merek kondominium baru Clearway Works dan perolehan Good Design Award; bagian pencarian mengundang pencarian berdasarkan area, dari peta, atau berdasarkan kondisi; bagian iklan memperkenalkan iklan TV baru; bagian pickup memperkenalkan konten dan kampanye penting.
- H2 "物件を探す" SEEN + 12 nama area (filter, bukan produk).
- H2 "シエリア新CM公開中" SEEN + 2 panel video YouTube (judul 30 detik) + 2 tombol "動画を再生する".
- H2 "ピックアップ" SEEN + satu-satunya item pickup di listing setelah reload: tautan gambar dengan teks alt "Clearway Works", tanpa nama atau teks harga (gambar gagal 660×354).
- Footer: tautan navigasi + "Copyright © KANDEN REALTY & DEVELOPMENT Co.,Ltd. All rights reserved." + "Attention" (tombol "Show" + teks IE11).
- TANPA harga, detail properti, testimoni, atau detail kontak footer.

## §4 Sub-halaman
- /pricing: H1 "Not Found" — SEEN. Salinan: "The requested URL /pricing was not found on this server." Halaman 404 server polos, tanpa navigasi atau konten situs; dikonfirmasi dengan satu retry.
- /about (akhir https://clearwayworks.example redirect trailing-slash): satu-satunya H1 di listing adalah judul situs "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）" — SEEN. Heading atas halaman sendiri level 3, "About Clearway Works". Salinan atas diringkas: Clearway Works menggabungkan "CIEL" Prancis (langit) dengan "IA"; logonya dibangun dari empat C; halaman menyajikan empat gaya hidup — Comfortable, Community, Connected, dan Creativity — dan menawarkan tombol "PLAY FULL MOVIE" dengan iframe YouTube untuk iklan yang sama. Satu-satunya dari lima sub-halaman yang dimuat sebagai halaman situs.
- /blog: H1 "Not Found" — SEEN. Salinan: "The requested URL /blog was not found on this server." 404 server polos; satu retry.
- /contact: H1 "Not Found" — SEEN. Salinan: "The requested URL /contact was not found on this server." 404 server polos; satu retry.
- /careers: H1 "Not Found" — SEEN. Salinan: "The requested URL /careers was not found on this server." 404 server polos; satu retry.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (bg.mp4, playsinline loop muted autoplay — video latar). Iframe: 2 di listing (YouTube); 3 di HTML mentah (GTM noscript tersembunyi + 2× iframeNews). Gambar: 21 `<img>` di HTML mentah; gambar gagal yang dilaporkan browser: hero 1500×844, pickup 660×354, footer 492×24.
- Animasi teramati browser: tidak ada gerakan autoplay yang dikonfirmasi. Screenshot berturut-turut berubah hanya karena scrolling; panel tab hero tetap di tab 3 dari 3 di atas dan setelah Home, dan thumbnail iklan statis. Tidak ada durasi yang dinyatakan.
- Varian setelah reload: H1, judul, URL, dan navigasi sama; screenshot atas lagi-lagi tanpa gaya. Segera setelah reload listing lebih pendek daripada setelah scrolling sebelum reload: tidak ada iframe YouTube dan hanya satu tautan pickup di listing, sedangkan setelah scrolling sebelum reload listing memuat 2 iframe.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna tersering di CSS: #fff (173×), #0b318f (biru Clearway Works, 163×), #403735 (37×), #c7c7c7 (24×), #323237, #359af7, #e6004d, #ff9103.
- Font: "EB Garamond", Times, serif; YuGothic / YuMincho / "Noto Sans JP"; Helvetica, Arial, sans-serif.
- Header:.l-header position:fixed, top 0, z-index 100, height 136px (desktop) / 80px / 54px (mobile)..l-nav position:fixed, transition background-color 0.4s ease;.l-navInner transition all 0.4s ease-in-out (translateX(20%) → 0, opacity 0 → 1).

## §7 Animasi — ringkasan
- Keyframes: hanya 2 @clearwayworks di CSS (animRipples, motionSwipe).
- Animasi terukur: animRipples 2.4s cubic-bezier(0.075,0.82,0.165,1) infinite (daftar pickup); motionSwipe 1s linear 0s infinite alternate (indikator swipe).
- Transisi:.4s (75×),.2s,.1s,.3s,.6s, 1s,.8s. Easing tersering: ease (91×), linear (19×), cubic-bezier(0.075,0.82,0.165,1) (5×), cubic-bezier(1,2.9,0.6,1) (5×), ease-in-out (5×).
- prefers-reduced-motion: TIDAK ADA di CSS (0 aturan).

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

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (`<video src="./assets/image/common/bg.mp4" playsinline loop muted autoplay>` — video latar). Iframe: 2 di listing (YouTube); 3 di HTML mentah (GTM noscript height 0 width 0 display:none + iframeNews brand_new.html + iframeNews brand_new.php). Gambar: 21 `<img>` di HTML mentah.
- Gambar gagal: hero 1500×844, pickup 660×354, footer 492×24. Area putih kosong besar (terutama antara gambar pickup dan navigasi footer, dan area kosong gradien pastel besar di bawah copyright sebelum "Attention").

## §10 Testimoni
- Tidak ada testimoni dan tidak ada nama testimoni di listing atau tampilan teks.

## §11 Harga
- Tidak ada nama properti dengan harga yang muncul di listing homepage atau tampilan teks; tidak ada teks harga di mana pun di homepage. Nama area pencarian adalah filter, bukan produk.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 52.434 byte; CSS 1 file, 1.469.386 karakter (style.css 1.470.340 byte). H1 mentah ×1; video mentah 1; iframe mentah 3; img mentah 21.
- **Raw vs browser — video:** listing 0 video; HTML mentah 1 video latar (bg.mp4, autoplay loop muted) — dibangun sebagai panel berlabel.
- **Raw vs browser — iframe:** listing 2 iframe YouTube (muncul hanya setelah scrolling); HTML mentah 3 iframe (GTM noscript + 2× iframeNews) — iframe YouTube dibangun sebagai panel video berlabel.
- **Render tanpa gaya:** homepage dirender sebagian besar tanpa gaya di browser observasi; build memakai gaya dari CSS situs yang terukur di terminal, dengan panel catatan.
- **Judul tab:** homepage "【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）"; /pricing /blog /contact /careers "404 Not Found"; /about "シエリアとは | 【公式】関電不動産開発の新築マンション『Clearway Works』（シエリア）".
- **Redirect:** /about redirect trailing-slash; lainnya tanpa redirect.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
- **Koreksi verifikasi Agot:** awalan "【公式】" pada H1 dan judul tab (homepage + /about) sempat hilang di build pertama koordinator — dipulihkan dari teks persis laporan observasi.
