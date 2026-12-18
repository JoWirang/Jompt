# Prompt Final — Lumen Craft 13 (#939, SiteInspire)

Replikakan situs Lumen Craft 13 (https://lumencraft13.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Lumen Craft 13 | Official Website". Teks Jepang dipertahankan apa adanya.

## Halaman utama
- Header: announcement bar "Now Shipping Worldwide" (carousel "1 / 1", tombol "Previous slide"/"Next slide" — interval tidak diketahui, JANGAN invent timing); H1 "Lumen Craft 13 ONLINE STORE" (structure-only — secara visual wordmark/logo "Lumen Craft 13"); navigasi MEN, WOMEN, COLLECTION, STORIES, ABOUT, ( LOG IN ), cart "0".
- Modal country/language (panel, terpusat, tetap, di semua halaman, tidak didismiss): "Hello," / "Please select your Country · Region and language to continue." / "Country · Region" — "United States" / "Language" — "Japanese" / "English" (English dipilih) / tombol "Apply".
- H2 "AW 2026 COLLECTION" / "AUTUMN WINTER 2026"; tautan "Autumn Winter 2026 : Close-Up" dan "Autumn Winter 2026 Look Book".
- H2 "Spring Summer 2027 Collection" / "SPRING SUMMER 2027"; H3 "Lumen Craft 13 SPRING SUMMER 2027 MEN'S & WOMEN'S COLLECTION" (judul iframe YouTube — panel berlabel, 0:00/13:21, channel "Lumen Craft 13", "5.75k subscribers", TIDAK diputar); H3 "SS 2026 Collection", "AW 2026 Collection", "SS 2021 Collection", "AW 2021 Collection".
- H4 "Newsletter" (field "Enter your e-mail"); H4 "Country · Region and Language".
- Footer: Newsletter + "Enter your e-mail"; "Country · Region and Language", "United States", "English"; Help, Legal, Instagram, Facebook; "© Lumen Craft 13". TIDAK ADA kontak footer.
- Cookie banner (panel, tetap di bawah, tidak didismiss): teks persis "We use cookies to enhance your experience. By continuing to visit this site, you agree to our use of cookies. learn more about cookies" + tombol "deny cookies" / "allow cookies" ("(Agree)") + "learn more about cookies" / "More info".
- TIDAK ADA produk individual, harga, atau testimoni.

## Sub-halaman
- /pricing, /careers: template 404 yang sama — H1 "Lumen Craft 13 ONLINE STORE" + "We're sorry." + teks 404 (lihat spesifikasi) + breadcrumb "Lumen Craft 13 / Not Found" + H4 "Newsletter" / "Country · Region and Language".
- /about: live — H1 "Lumen Craft 13 ONLINE STORE", H2 "ABOUT", breadcrumb "Lumen Craft 13 / ABOUT", intro Jepang DIRINGKAS (didirikan 2015 oleh Iwai Ryota di Tokyo; bahan baku pilihan, kerajinan Jepang, penekanan pada kain; perusahaan 株式会社オーラリー), tautan "Lumen Craft 13 ABOUT".
- /blog: live — H1 "Lumen Craft 13 ONLINE STORE", breadcrumb "Lumen Craft 13 / ブログ", "BLOG" + filter ALL, EVENT, COODINATE, SHOP, NEW ITEM, OTHER; tidak ada postingan; "ブログ記事は準備中です。"
- /contact: live — DUA H1 ("Lumen Craft 13 ONLINE STORE" + "CONTACT"); intro dikutip persis (lihat spesifikasi); jam "10:00 AM – 6:00 PM (JST)"; domain "@lumencraft13.jp" dan "@lumencraft13-office.jp" sebagai catatan allow-listing, BUKAN alamat kontak; form (nama, email, jenis pertanyaan, subjek, detail) + tombol "Confirm".

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja. Iframe YouTube live dibangun sebagai panel, BUKAN elemen iframe.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — semua halaman Lumen Craft 13 punya H1 (homepage 1, /pricing 1, /about 1, /blog 1, /contact 2, /careers 1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- TIDAK ADA token "USD" di HTML/CSS/JS — literal "USD" 177× di HTML mentah hanya di daftar pemilih negara, bukan teks terlihat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft13.example — dicek terminal 28 Nov 2026, homepage 92.133 byte, CSS 13 file, total 317.211 karakter.
- Font: "Marcellus", "Yu Gothic Medium"/YuGothic/"游ゴシック体", "Oswald", "Times New Roman"/YuMincho, gill-sans-nova.
- Warna token: tidak tercatat (tidak ada token warna situs yang diekstrak dari CSS yang dicek).
- Durasi & easing: transition tersering 1 detik (35×) dan 500ms (32×), lalu 0.3 detik (17×), 300ms (10×); "all 1s ease" 10×; "background 300ms ease" 6×; "opacity 0.3s" 5×; "all 0.3s ease-in-out" 5×; sp-anime 1s infinite linear; swiper-preloader-spin 1s infinite linear; sp-menu-toggle-line1/line2 1s; keyframes fadeOut, rotate, sp-anime, sp-menu-toggle-line1, sp-menu-toggle-line2, swiper-preloader-spin; easing tersering ease (50×), ease-out (21×), ease-in-out (12×), linear (11×).
- Layout & mobile: breakpoint max-width 750px (77×), min-width 40.063em, min-width 751px, min-width 64.063em, max-width 1023px, min-width 1366px.
- Raw HTML: 0 `<video>`, 44 `<img>`, 2 `<h1>` (keduanya alt logo "Lumen Craft 13 ONLINE STORE"), 2 `<iframe>` (GTM noscript hidden + YouTube embed autoplay=1 mute=1 loop=1); literal "USD" 177× di daftar pemilih negara ("USD - $" per negara) — bukan teks terlihat.
- Yang BELUM TERAMATI: durasi keyframes fadeOut dan rotate (keyframes ada, shorthand tidak terukur di CSS yang dicek); token warna situs.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Announcement bar carousel ("1 / 1", Previous/Next) | tidak tercatat (carousel, interval tidak diketahui) | tidak tercatat | Terverifikasi |
| 2 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 3 | 44 <img> di HTML mentah | 44 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 4 | 2 <h1> di HTML mentah | 2 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 2 <iframe> di HTML mentah | 2 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | Iframe YouTube 0:00/13:21 (autoplay=1 mute=1 loop=1 di HTML mentah) | video 13:21, autoplay terukur di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | Animasi sp-anime (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Animasi swiper-preloader-spin (CSS) | 1 detik (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 9 | Transition tersering (CSS) | 1 detik (terukur di CSS) | ease (terukur di CSS) | Terverifikasi |
| 10 | Animasi sp-menu-toggle-line1/line2 (CSS) | 1 detik (terukur di CSS) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9/20.
