# Prompt Final — Ridgeline East (batch 248, #1240)

Situs: https://ridgelineeast.example (redirect ke https://ridgelineeast.example Russian Drift Series — build mengikuti situs yang diamati di ridgelineeast.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://ridgelineeast.example — judul "Russian Drift Series, Российская дрифт серия". ridgelineeast.example redirect ke ridgelineeast.example.
- TIDAK ada banner cookie, modal/pop-up, sign-in wall, atau bot check/CAPTCHA. Panel sidebar "ВХОД" ("ВХОД ДЛЯ УЧАСТНИКОВ", "ЗАЯВКА НА ЭТАП") tidak memblokir halaman.
- TIDAK ada yang jelas fixed selama seluruh scroll. Header gelap (logo, ikon sosial, pencarian, iklan "ВТБ", navigasi magenta) menghilang setelah scroll pertama dan tidak muncul lagi saat scrolling ke bawah. Panel Telegram terlihat di kolom kanan atas/tengah tetapi tidak ada di dekat footer — tidak fixed persisten. Tidak ada bar cookie, chat, atau bar lain yang tetap di bawah.
- Home bekerja (footer → atas, header/carousel/sidebar yang sama). Reload bekerja (tampilan atas, judul, URL, dan slide carousel pertama yang sama). Tidak ada varian.
- H1: TIDAK ada. Heading: H2 "ВХОД" (SEEN, sidebar kanan); H2 "МЫ В TELEGRAM" (SEEN, sidebar kanan). Tidak ada heading lain.
- Header: logo besar "RDS ГРАН-ПРИ", "КОМИТЕТ ДРИФТА" / "Российская автомобильная федерация", "КОНТАКТЫ", ikon VK/YouTube/Rutube/Telegram, pencarian "поиск по сайту…", iklan "РЕКЛАМА" / "ВТБ" / "Генеральный спонсор", nav magenta: "ГЛАВНАЯ", "РЕЗУЛЬТАТЫ", "ПИЛОТЫ", "КОМАНДЫ", "МЕДИА", "ПАРТНЕРЫ", "ДЛЯ ПРЕССЫ", "ДОКУМЕНТЫ RDS".
- Carousel lebar kiri + poster kanan; sidebar kanan: "ВХОД", "МАГАЗИН РДС", "Правила для зрителей этапов RDS GP", "МЫ В TELEGRAM".
- Sub-copy (diringkas): kolom utama daftar berita panjang ~20 kartu bertanggal 3–27 Nov 2026 (putaran, final, kualifikasi, hasil RDS GP, nama pembalap dan tim di headline); panel Telegram postingan terbaru 27–28 Nov 2026; carousel mempromosikan toko, aplikasi RDS, blog, musim.
- Produk: "RDS SHOP", "RDS APP", "RDS - БЛОГ", materi musim "RDS", "МАГАЗИН РДС", "Правила для зрителей этапов RDS GP". Tidak ada harga.
- Testimoni: tidak ada.
- Footer: "hello@ridgelineeast.example" ("Магазин"), "hello@ridgelineeast.example" ("Спонсорство и размещение рекламы:"), "hello@ridgelineeast.example" ("Остальные вопросы"), "ridgelineeast.example" ("Технические взносы участников:"), "GT-Shop.ru" ("Разработка и поддержка -"), "© 2009-2026 Все права защищены ООО «Русская Дрифт Серия», ИНН 7724805877", "Пользовательское соглашение", "Политика конфиденциальности", "Мы в соц. сетях:". Tidak ada telepon atau alamat pos.
- Video/iframe listing: 0 video, 1 iframe (widget Telegram).
- /pricing /about /blog /contact /careers: halaman 404 situs yang identik, H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN + H3 duplikat yang sama + breadcrumb "ГЛАВНАЯ / 404: СТРАНИЦА НЕ НАЙДЕНА".

## Struktur halaman
- `index.html` — beranda (header gelap + navigasi magenta + carousel lebar + poster kanan + sidebar "ВХОД" + "МАГАЗИН РДС" + "Правила для зрителей этапов RDS GP" + "МЫ В TELEGRAM" + panel iframe widget Telegram + daftar berita ~20 kartu (diringkas) + footer; TIDAK ada H1).
- `pricing.html` — halaman 404 situs (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN + H3 duplikat yang sama + breadcrumb "ГЛАВНАЯ / 404: СТРАНИЦА НЕ НАЙДЕНА" + area kosong abu-abu muda + header/nav/sidebar yang sama + footer yang sama; URL akhir ridgelineeast.example).
- `about.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `blog.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `contact.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `careers.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `style.css` — gaya (header gelap; nav magenta; carousel abu-abu; panel iframe berlabel).
- `script.js` — catatan.

## Homepage
- Header gelap ("RDS ГРАН-ПРИ" + "КОМИТЕТ ДРИФТА" / "Российская автомобильная федерация" + "КОНТАКТЫ" + VK/YouTube/Rutube/Telegram + "поиск по сайту…" + "РЕКЛАМА" / "ВТБ" / "Генеральный спонсор" + nav magenta) + carousel lebar ("RDS SHOP" hoodie, "стиль здесь"; panah Previous/Next; "RDS SHOP" · "RDS APP" · "RDS - БЛОГ" · materi musim "RDS") + poster kanan + sidebar ("ВХОД" + "ВХОД ДЛЯ УЧАСТНИКОВ" + "ЗАЯВКА НА ЭТАП" + "МАГАЗИН РДС" + "Правила для зрителей этапов RDS GP" + "МЫ В TELEGRAM" + panel iframe widget Telegram) + daftar berita ~20 kartu 3–27 Nov 2026 (diringkas) + footer.
- TIDAK ada H1. Tidak ada harga. Tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman 404 situs yang identik (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN + H3 duplikat "404: СТРАНИЦА НЕ НАЙДЕНА" + breadcrumb "ГЛАВНАЯ / 404: СТРАНИЦА НЕ НАЙДЕНА" + area kosong abu-abu muda besar + sidebar kanan "RDS SHOP", "ВХОД", "МЫ В TELEGRAM" + footer yang sama). URL akhir ridgelineeast.example<path>/ (trailing slash), judul tab "404".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 1 di listing (widget Telegram); 1 mentah (widget Telegram). Gambar: 53 `<img>` mentah.
- Gerakan: carousel dengan panah "Previous" / "Next"; slide pertama yang sama di semua tampilan; tidak ada pergantian slide yang diamati selama periode observasi yang singkat. Tidak ada animasi lain yang jelas diamati.
- Loading: 0 gambar tidak tersedia; 1 gambar masih pending saat sampling pada pemuatan pertama dan setelah reload, di posisi poster kanan (poster itu sendiri terlihat).

## Warna dan tipografi (terukur dari terminal)
- Font: "HeliosCond" + "OpenSans" + "FontAwesome" + "Glyphicons Halflings" + Arial.
- Warna: gelap header #202126; magenta nav #c7086c (dot aktif #d50370); abu-abu slider #4f5055; putih #fff.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (bukan fixed) | tidak berlaku (header hilang setelah scroll pertama, teramati di browser; tidak ada aturan position:fixed untuk .b_header di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Transisi slide carousel (.carousel-inner > .item) | 0,6 detik (transition:0.6s ease-in-out left, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 3 | Carousel auto-advance (interval tidak terukur) | tidak tercatat (interval autoplay tidak terukur; tidak ada pergantian slide teramati) | tidak tercatat | Belum terverifikasi |
| 4 | Animasi fa-spin 2s infinite linear | 2 detik (animation:fa-spin 2s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi spinner fancybox-loading (a 0.8s infinite linear) | 0,8 detik (animation:a 0.8s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Transisi transform 0.3s ease-out | 0,3 detik (transition:transform 0.3s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 7 | Transisi transform 0.6s ease-in-out | 0,6 detik (transition:transform 0.6s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 1 `<iframe>` di listing dan di HTML mentah (widget Telegram) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgelineeast.example — dicek terminal 29 Nov 2026, homepage 52.484 byte, CSS 3 file (284.692 karakter; 2023.09.18.additionals.css 20.514 byte, production2.min.css 263.695 byte, vdrifte2.css 487 byte) + 1 blok inline `<style>` (46 karakter).
- Font: "HeliosCond" + "OpenSans" + "FontAwesome" + "Glyphicons Halflings" + Arial.
- Warna token: gelap header #202126; magenta nav #c7086c (dot aktif #d50370); abu-abu slider #4f5055; putih #fff.
- Elemen utama: `.b_header ._comitet { position:absolute; left:3%; top:0; width:14.3%; background-color:#202126 }`; `.b_main_slider { background-color:#4f5055; margin-bottom:30px; border-radius:6px; overflow:hidden }`; `.owl-carousel .animated { animation-duration:1s; animation-fill-mode:both }`; `.owl-carousel .fadeOut { animation-name:fadeOut }`; `.carousel-inner > .item { transition:0.6s ease-in-out left }`; H1 mentah ×0; video mentah 0; iframe mentah 1 (widget Telegram, src xn--r1a.website/s/russiandriftseries); img mentah 53; literal "USD" ×0.
- Durasi & easing: fa-spin 2s infinite linear; a 0.8s infinite linear (.fancybox-loading); progress-bar-stripes 2s linear infinite (Bootstrap, library); transisi transform 0.3s ease-out, transform 0.6s ease-in-out, all 0.2s cubic-bezier(0.25,0.46,0.45,0.94), all 0.5s, opacity 0.4s ease, width 0.6s ease, .carousel-inner > .item 0.6s ease-in-out left, .owl-height height 0.5s ease-in-out; keyframes 4 (a, fa-spin, fadeOut, progress-bar-stripes); easing tersering ease-in-out ×42.
- Yang BELUM TERAMATI: durasi animasi lain yang tidak ada di CSS yang diambil; tidak ada prefers-reduced-motion di CSS; interval autoplay carousel tidak terukur (tidak ada pergantian slide teramati); nama sponsor/media-partner di bawah panel Telegram tidak terbaca sepenuhnya.
