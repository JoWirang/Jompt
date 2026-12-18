# Spesifikasi — Ridgeline East (batch 248, #1240)

Situs: https://ridgelineeast.example (redirect ke https://ridgelineeast.example Russian Drift Series — build mengikuti situs yang diamati di ridgelineeast.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: dimasukkan sebagai https://ridgelineeast.example — redirect ke https://ridgelineeast.example Judul tab: "Russian Drift Series, Российская дрифт серия".
- Panel pemblokir: TIDAK ada banner cookie, modal/pop-up, sign-in wall, atau bot check/CAPTCHA yang terlihat. Panel sidebar berjudul "ВХОД" ada, dengan "ВХОД ДЛЯ УЧАСТНИКОВ" dan "ЗАЯВКА НА ЭТАП", tetapi tidak memblokir halaman.
- Yang tetap menempel saat scrolling: tidak ada yang jelas fixed selama seluruh scroll. Header gelap (logo, ikon sosial, pencarian, iklan "ВТБ" dan navigasi magenta) menghilang setelah scroll pertama dan tidak muncul lagi saat scrolling ke bawah. Panel Telegram terlihat di kolom kanan pada posisi scroll atas/tengah tetapi tidak ada di dekat footer, jadi tidak fixed secara persisten. Tidak ada bar cookie, chat, atau bar lain yang tetap di bawah.
- Home: bekerja. Satu tekanan Home dari footer mengembalikan halaman ke atas, menampilkan header, carousel, dan sidebar yang sama seperti saat pertama dimuat. Reload: bekerja. Satu reload mengembalikan tampilan atas yang sama, judul tab dan URL yang sama, dengan slide carousel pertama yang sama. Tidak ada varian, perubahan layout, banner, atau panel baru yang muncul setelah reload.
- H1: TIDAK ada. Tidak ada H1 di listing halaman dan tidak ada yang terbaca jelas di screenshot mana pun.
- Semua heading, dalam urutan halaman: H2 "ВХОД" (SEEN — terbaca jelas di screenshot, di sidebar kanan); H2 "МЫ В TELEGRAM" (SEEN — terbaca jelas di screenshot, di sidebar kanan). Tidak ada heading lain yang terdaftar.
- Sub-copy, DIRINGKAS: kolom utama adalah daftar berita panjang, sekitar 20 kartu, bertanggal 3–27 Nov 2026, merangkum putaran, final, kualifikasi, dan hasil Russian Drift Series GP, dengan nama pembalap dan tim di headline. Panel Telegram menampilkan postingan terbaru bertanggal 27–28 Nov 2026. Carousel mempromosikan toko, aplikasi RDS, blog, dan musim. Tidak ada paragraf panjang yang dikutip.
- Produk/layanan unggulan, nama dan harga persis: item carousel/sidebar adalah "RDS SHOP", "RDS APP", "RDS - БЛОГ" dan materi musim "RDS", plus tombol sidebar "МАГАЗИН РДС" dan "Правила для зрителей этапов RDS GP". Tidak ada harga yang ditampilkan di mana pun di beranda di listing atau screenshot — tidak ada harga, mata uang, atau harga "beli" yang terbaca.
- NAMA testimoni saja: tidak ada. Tidak ada seksi testimoni atau teks testimoni yang diamati, jadi tidak ada nama yang diberikan dan tidak ada teks testimoni yang dikutip.
- Detail kontak footer, string persis: "hello@ridgelineeast.example" (berlabel "Магазин"); "hello@ridgelineeast.example" (berlabel "Спонсорство и размещение рекламы:"); "hello@ridgelineeast.example" (berlabel "Остальные вопросы"); "ridgelineeast.example" (berlabel "Технические взносы участников:"); "GT-Shop.ru" (berlabel "Разработка и поддержка -"); "© 2009-2026 Все права защищены ООО «Русская Дрифт Серия», ИНН 7724805877"; "Пользовательское соглашение"; "Политика конфиденциальности"; "Мы в соц. сетях:". Tidak ada nomor telepon atau alamat pos yang ditampilkan di footer.
- Jumlah video dan iframe dari listing halaman: 0 elemen video yang terdaftar; 1 iframe (widget Telegram).
- Gerakan/animasi yang diamati, TANPA menebak durasi: carousel dengan panah "Previous" / "Next" ada di atas; slide pertama yang sama (hoodie "RDS SHOP", "стиль здесь") ditampilkan saat pertama dimuat, setelah Home, dan setelah reload, dan tidak ada pergantian slide yang diamati selama periode observasi yang singkat. Tidak ada animasi lain yang jelas diamati.
- Kegagalan pemuatan / area kosong: pemeriksaan gambar browser melaporkan 0 gambar tidak tersedia pada tampilan beranda, dengan 1 gambar masih pending saat sampling pada pemuatan pertama dan setelah reload, di posisi poster kanan (poster itu sendiri terlihat di screenshot). Tidak ada area konten kosong yang terlihat di beranda; kartu berita, sidebar, dan footer semuanya ter-render.

## §2 Struktur halaman
- `index.html` — beranda (header gelap + navigasi magenta + carousel lebar + poster kanan + sidebar "ВХОД" + "МАГАЗИН РДС" + "Правила для зрителей этапов RDS GP" + "МЫ В TELEGRAM" + panel iframe widget Telegram + daftar berita ~20 kartu (diringkas) + footer; TIDAK ada H1).
- `pricing.html` — halaman 404 situs (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN + H3 duplikat yang sama + breadcrumb "ГЛАВНАЯ / 404: СТРАНИЦА НЕ НАЙДЕНА" + area kosong abu-abu muda + header/nav/sidebar yang sama + footer yang sama; URL akhir ridgelineeast.example).
- `about.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `blog.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `contact.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `careers.html` — halaman 404 situs, identik dengan /pricing (H1 "404: СТРАНИЦА НЕ НАЙДЕНА" SEEN; URL akhir ridgelineeast.example).
- `style.css` — gaya (header gelap; nav magenta; carousel abu-abu; panel iframe berlabel).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header gelap dengan logo besar "RDS ГРАН-ПРИ", "КОМИТЕТ ДРИФТА" / "Российская автомобильная федерация", "КОНТАКТЫ", ikon VK, YouTube, Rutube dan Telegram, kotak pencarian "поиск по сайту…", iklan "РЕКЛАМА" / "ВТБ" / "Генеральный спонсор", dan bar navigasi magenta: "ГЛАВНАЯ", "РЕЗУЛЬТАТЫ", "ПИЛОТЫ", "КОМАНДЫ", "МЕДИА", "ПАРТНЕРЫ", "ДЛЯ ПРЕССЫ", "ДОКУМЕНТЫ RDS". Di bawahnya carousel lebar di kiri dan poster di kanan. Sidebar kanan di bawah poster memuat "ВХОД", "МАГАЗИН РДС", "Правила для зрителей этапов RDS GP" dan "МЫ В TELEGRAM".
- H1: TIDAK ada.
- Heading dalam urutan halaman: H2 "ВХОД" — SEEN (sidebar kanan); H2 "МЫ В TELEGRAM" — SEEN (sidebar kanan). Tidak ada heading lain yang terdaftar.
- Sub-copy: lihat ringkasan di §1 (daftar berita ~20 kartu 3–27 Nov 2026; panel Telegram 27–28 Nov 2026; carousel toko/aplikasi/blog/musim).
- Produk/layanan: "RDS SHOP", "RDS APP", "RDS - БЛОГ", materi musim "RDS", "МАГАЗИН РДС", "Правила для зрителей этапов RDS GP"; tidak ada harga.
- Testimoni: tidak ada.
- Footer: "hello@ridgelineeast.example" ("Магазин"), "hello@ridgelineeast.example" ("Спонсорство и размещение рекламы:"), "hello@ridgelineeast.example" ("Остальные вопросы"), "ridgelineeast.example" ("Технические взносы участников:"), "GT-Shop.ru" ("Разработка и поддержка -"), "© 2009-2026 Все права защищены ООО «Русская Дрифт Серия», ИНН 7724805877", "Пользовательское соглашение", "Политика конфиденциальности", "Мы в соц. сетях:"; tidak ada telepon atau alamat pos.
- Varian setelah reload: tidak ada — tampilan atas, judul tab, URL, dan slide carousel pertama yang sama.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact dan /careers: kelima sub-halaman menampilkan bagian atas 404 yang identik, dengan header, navigasi, dan sidebar kanan yang sama seperti beranda. H1 (SEEN, terbaca jelas di setiap screenshot): "404: СТРАНИЦА НЕ НАЙДЕНА". H3 duplikat dengan teks yang sama, "404: СТРАНИЦА НЕ НАЙДЕНА", muncul di bawahnya. Breadcrumb: "ГЛАВНАЯ / 404: СТРАНИЦА НЕ НАЙДЕНА". Fakta kunci di atas masing-masing: tidak ada konten pricing, perusahaan, blog, contact, atau careers; area utama selebihnya adalah ruang kosong abu-abu muda yang besar, dengan sidebar kanan tetap menampilkan "RDS SHOP", "ВХОД" dan "МЫ В TELEGRAM". Footer yang sama seperti di beranda mengikuti di bawah lipatan. URL akhir masing-masing ridgelineeast.example<path>/ (trailing slash ditambahkan), judul tab "404".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (widget Telegram); 1 di HTML mentah (widget Telegram — lihat §12). Gambar: 53 `<img>` di HTML mentah.
- Gerakan: carousel dengan panah "Previous" / "Next"; slide pertama yang sama di semua tampilan; tidak ada pergantian slide yang diamati selama periode observasi yang singkat. Tidak ada animasi lain yang jelas diamati.
- Loading: 0 gambar tidak tersedia; 1 gambar masih pending saat sampling pada pemuatan pertama dan setelah reload, di posisi poster kanan (poster itu sendiri terlihat).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "HeliosCond" + "OpenSans" + "FontAwesome" + "Glyphicons Halflings" + Arial.
- Warna token: gelap header #202126; magenta nav #c7086c (dot aktif carousel #d50370); abu-abu slider #4f5055; putih #fff.
- Elemen utama: `.b_header ._comitet { position:absolute; left:3%; top:0; width:14.3%; background-color:#202126 }`; `.b_main_slider { background-color:#4f5055; margin-bottom:30px; border-radius:6px; overflow:hidden }`; `.owl-carousel .animated { animation-duration:1s; animation-fill-mode:both }`; `.owl-carousel .fadeOut { animation-name:fadeOut }`; `.carousel-inner > .item { transition:0.6s ease-in-out left }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): fa-spin 2s infinite linear (FontAwesome); a 0.8s infinite linear (.fancybox-loading spinner); progress-bar-stripes 2s linear infinite (Bootstrap, library); .owl-carousel .animated { animation-duration:1s; animation-fill-mode:both }; .owl-carousel .fadeOut { animation-name:fadeOut }.
- Transisi: transform 0.3s ease-out; transform 0.6s ease-in-out; all 0.2s cubic-bezier(0.25,0.46,0.45,0.94); all 0.5s; opacity 0.4s ease; width 0.6s ease; .carousel-inner > .item transition 0.6s ease-in-out left; .owl-height transition height 0.5s ease-in-out; .owl-item .owl-lazy transition opacity 0.4s ease.
- Keyframes: 4 (a, fa-spin, fadeOut, progress-bar-stripes).
- Easing tersering: ease-in-out ×42; ease ×8; ease-out ×5.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (widget Telegram); 1 di HTML mentah (widget Telegram). Gambar: 53 `<img>` di HTML mentah.
- Area kosong: area utama sub-halaman 404 adalah ruang kosong abu-abu muda yang besar; 1 gambar poster masih pending saat sampling.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di mana pun; tidak ada harga, mata uang, atau harga "beli" yang terbaca.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — iframe: mentah 1, listing 1 — iframe yang SAMA: widget Telegram (src xn--r1a.website/s/russiandriftseries); build mengikuti listing (panel berlabel).
- Raw vs browser — H1: mentah ×0, listing ×0 — konsisten; tidak ada H1 di beranda.
- Raw vs browser — video: mentah 0, listing 0 — konsisten.
- Nama sponsor / siaran / media-partner persis di bawah panel Telegram tidak dapat dibaca sepenuhnya, karena logo-logo itu ada di listing hanya sebagai tautan tanpa nama yang terbaca di screenshot, selain "ВТБ" sebagai general sponsor.
- ridgelineeast.example redirect ke ridgelineeast.example; kelima sub-halaman mendarat di halaman 404 situs di ridgelineeast.example<path>/ (trailing slash ditambahkan).
- Tidak ada timing carousel, interval autoplay, atau durasi animasi yang dapat diamati dari browser, karena hanya screenshot diam yang diambil dan slide tidak berubah selama pengamatan itu; durasi tidak ditebak.
