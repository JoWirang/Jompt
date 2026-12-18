# Spesifikasi — Lumen Craft 13 (#939, SiteInspire)

- Situs: Lumen Craft 13 — https://lumencraft13.example
- Redirect: tidak ada redirect; homepage https://lumencraft13.example /pricing, /about, /blog, /contact, /careers tanpa redirect
- Judul tab: homepage "Lumen Craft 13 | Official Website"; /pricing dan /careers "404エラー - Lumen Craft 13 Official Website"; /about "会社概要 - Lumen Craft 13 Official Website"; /blog "ブログ一覧｜Lumen Craft 13 Official Website"; /contact "お問合せ入力 - Lumen Craft 13 Official Website"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 2, /careers 1
- Video per halaman (browser): homepage 0 <video> (1 iframe YouTube), /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 1, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 0–1 decoded, 0 pending, 0 unavailable saat scroll; sub-halaman masing-masing 1 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
Homepage curl 92.133 byte; CSS 13 file, total 317.211 karakter (base.css 8.555 + common-style.css 34.843 + foundation.min.css 147.722 + item.css 1.348 + item_list.css 13.637 + normalize.css 7.783 + pure-drawer.css 4.393 + style.css 60.330 + swiper-bundle.min.css 15.817 + top.css 6.508 + ulcc.min.css 5.638 + flexslider.css 6.940 + owl.carousel.css 4.744). Raw HTML: 0 `<video>`, 44 `<img>`, 2 `<h1>` (keduanya alt logo "Lumen Craft 13 ONLINE STORE"), 2 `<iframe>` (GTM noscript hidden + YouTube embed "https://lumencraft13.example"), literal "USD" 177× — semuanya di daftar pemilih negara ("USD - $" per negara, class country-currency), bukan teks terlihat. Font: "Marcellus", "Yu Gothic Medium"/YuGothic/"游ゴシック体", "Oswald", "Times New Roman"/YuMincho, gill-sans-nova. Transition tersering: 1 detik (35×), 500ms (32×), 0.3 detik (17×), 300ms (10×); "all 1s ease" 10×; "background 300ms ease" 6×; "opacity 0.3s" 5×; "all 0.3s ease-in-out" 5×. Animasi terukur: sp-anime 1s infinite linear; swiper-preloader-spin 1s infinite linear; sp-menu-toggle-line1 1s; sp-menu-toggle-line2 1s; keyframes fadeOut, rotate, sp-anime, sp-menu-toggle-line1, sp-menu-toggle-line2, swiper-preloader-spin. Easing tersering: ease (50×), ease-out (21×), ease-in-out (12×), linear (11×). Breakpoint: max-width 750px (77×), min-width 40.063em, min-width 751px, min-width 64.063em, max-width 1023px, min-width 1366px.

## Halaman utama (index.html)
- Keterbatasan: modal country/language terpusat dan cookie banner tetap menutupi tengah dan bawah setiap viewport sepanjang observasi; heading dan teks di bawahnya dicatat dari teks halaman yang dirender browser.
- Announcement bar: "Now Shipping Worldwide" — carousel ("1 / 1", tombol "Previous slide"/"Next slide"); interval tidak diketahui.
- Navigasi: "MEN", "WOMEN", "COLLECTION", "STORIES", "ABOUT", "( LOG IN )", cart "0".
- H1 "Lumen Craft 13 ONLINE STORE" — structure-only dalam praktik: secara visual ini adalah wordmark/logo "Lumen Craft 13", bukan teks heading penuh. Dibangun sebagai H1 dengan panel catatan.
- H2 "AW 2026 COLLECTION" / label "AUTUMN WINTER 2026"; tautan "Autumn Winter 2026 : Close-Up" dan "Autumn Winter 2026 Look Book".
- H2 "Spring Summer 2027 Collection" / label "SPRING SUMMER 2027"; H3 "Lumen Craft 13 SPRING SUMMER 2027 MEN'S & WOMEN'S COLLECTION" (judul iframe YouTube — 1 iframe, 0:00/13:21, channel "Lumen Craft 13", "5.75k subscribers" setelah reload; dibangun sebagai panel, TIDAK diputar). H3 terkait: "SS 2026 Collection", "AW 2026 Collection", "SS 2021 Collection", "AW 2021 Collection".
- H4 "Newsletter" (field placeholder "Enter your e-mail"); H4 "Country · Region and Language".
- Footer: "Newsletter" + "Enter your e-mail"; "Country · Region and Language", "United States", "English"; "Help", "Legal", "Instagram", "Facebook"; "© Lumen Craft 13". TIDAK ADA kontak footer (email, alamat pos, telepon).
- Cookie banner (tetap di bawah, tidak didismiss), teks persis: "We use cookies to enhance your experience. By continuing to visit this site, you agree to our use of cookies. learn more about cookies" — tautan/tombol "learn more about cookies" / "More info"; tombol "deny cookies" dan "allow cookies", yang terakhir ditampilkan "(Agree)".
- Modal country/language (terpusat, tetap, di semua halaman, tidak didismiss): "Hello," / "Please select your Country · Region and language to continue." / "Country · Region" — "United States"; "Language" — "Japanese" / "English" (English dipilih); tombol "Apply".
- TIDAK ADA produk individual, nama produk, kategori, atau tagline. TIDAK ADA harga di mana pun. TIDAK ADA testimoni.
- Gambar: pita abu-abu pucat lebar antar section dan di bawah video adalah latar section/footer situs, bukan kegagalan kosong; teks footer di area itu sangat redup di screenshot. Area video sempat tampak sebagai pita abu-abu polos di beberapa posisi scroll, lalu menampilkan frame runway (penonton dan model). Karena modal menutupi tengah viewport, citra/teks tengah tidak bisa diverifikasi tanpa halangan di halaman mana pun.
- Gerakan: foto fashion layar penuh berbeda muncul saat scroll (model outerwear beige, biru, kuning, hitam; close-up knitwear biru/ungu). Frame YouTube menampilkan adegan runway setelah reload; autoplay tidak terkonfirmasi; tidak ada yang diputar. Durasi tidak diukur.

## Sub-halaman
- /pricing (pricing.html): live 404. H1 "Lumen Craft 13 ONLINE STORE", H4 "Newsletter", H4 "Country · Region and Language". Teks: "We're sorry." "The page or file you are trying to access could not be found." "The URL may be entered incorrectly or the file may have been removed due to an update." "Please click the link below to return to the site. We apologize for the inconvenience." "*If you have bookmarked this page, please update the URL." Breadcrumb: "Lumen Craft 13 / Not Found".
- /about (about.html): live. H1 "Lumen Craft 13 ONLINE STORE", H2 "ABOUT", H4 "Newsletter", H4 "Country · Region and Language". Breadcrumb: "Lumen Craft 13 / ABOUT". Intro Jepang yang panjang DIRINGKAS: Lumen Craft 13 adalah brand yang didirikan 2015 oleh Iwai Ryota di Tokyo, membuat pakaian dari bahan baku pilihan dan kerajinan Jepang, bertujuan menghasilkan produk terbaik dunia, dengan penekanan khusus pada kain. Nama perusahaan: 株式会社オーラリー (Lumen Craft 13 Co., Ltd.), dengan tautan "Lumen Craft 13 ABOUT" ke lumencraft13.example.
- /blog (blog.html): live. H1 "Lumen Craft 13 ONLINE STORE", H4 "Newsletter", H4 "Country · Region and Language". Breadcrumb: "Lumen Craft 13 / ブログ". Intro: "BLOG", filter "ALL", "EVENT", "COODINATE", "SHOP", "NEW ITEM", "OTHER". Tidak ada postingan; halaman menyatakan "ブログ記事は準備中です。"
- /contact (contact.html): live. DUA H1: "Lumen Craft 13 ONLINE STORE" + "CONTACT"; H4 "Newsletter", H4 "Country · Region and Language". Intro dikutip persis: "Before contacting us, we kindly invite you to visit our FAQ page for immediate assistance." "If you require further assistance, please review the details below and complete the inquiry form." Jam layanan: "10:00 AM – 6:00 PM (JST)". Catatan: email dari "@lumencraft13.jp" dan "@lumencraft13-office.jp" harus diizinkan (allow-listing), balasan bisa lebih lama di akhir pekan/libur dan dijawab hari kerja berikutnya. Form: nama, email, jenis pertanyaan, subjek, detail, tombol "Confirm". Tidak ada yang diisi/dikirim.
- /careers (careers.html): live 404, bentuk sama seperti /pricing. H1 "Lumen Craft 13 ONLINE STORE", H4 "Newsletter", H4 "Country · Region and Language". Teks "We're sorry." yang sama. Breadcrumb: "Lumen Craft 13 / Not Found".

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

## §12 Catatan lain
- Literal "USD" 177× di HTML mentah — semuanya di daftar pemilih negara ("USD - $" per negara, class country-currency), bukan teks terlihat; TIDAK ADA token "USD" di HTML/CSS/JS build.
- Domain "@lumencraft13.jp" dan "@lumencraft13-office.jp" di /contact adalah catatan allow-listing, BUKAN alamat kontak — dicatat sebagai catatan, bukan alamat kontak.
- H1 "Lumen Craft 13 ONLINE STORE" structure-only (wordmark/logo secara visual) — dibangun sebagai H1 dengan panel catatan.
- Raw-vs-browser: 0 `<video>` mentah vs 0 browser; 44 `<img>` mentah vs 0–1 decoded browser; 2 `<h1>` mentah (alt logo) vs 1 browser; 2 `<iframe>` mentah (GTM noscript + YouTube) vs 1 browser (YouTube).
- Intro Jepang /about diringkas, bukan dikutip penuh.
- Pita abu-abu pucat antar section adalah latar situs, bukan kegagalan load.
