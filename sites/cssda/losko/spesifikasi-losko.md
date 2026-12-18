# Spesifikasi — Clearway North (batch 244, #1217)

Situs: https://clearwaynorth.example Observasi visual 29 Nov 2026 (dua kunjungan: pertama + lanjutan setelah reload); inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://clearwaynorth.example — judul "Clearway North — журнал об искусстве, архитектуре и фотографии".
- Header sticky di atas (ikon menu di kiri, "Clearway North" di tengah, "EN", "TELEGRAM", ikon pencarian di kanan).
- Banner cookie fixed di bawah (tidak ditutup): "Мы используем файлы cookie и сервис веб-аналитики Яндекс.Метрика для работы сайта и анализа посещаемости." / "Оставаясь на сайте, вы соглашаетесь на обработку cookie." + "Подробнее" + "Принять".
- Modal muncul setelah scroll pertama (kunjungan pertama): dialog di tengah "Ковры во дворах Восточной Европы" ("9 фото", "Читать далее в Telegram", "Подписаться", "×") — memblokir scrolling sampai reload; TIDAK muncul lagi pada kunjungan lanjutan.
- H1 beranda: listing-only "Clearway North — журнал об искусстве, архитектуре и фотографии" (tidak ada H1 yang SEEN sebagai teks halaman yang terlihat).
- Hero (kunjungan lanjutan, region "Главный материал"): H2 "Гении, миллионеры, филантропы: кем были коллекционеры Морозовы?" + "Читать далее".
- "Последние материалы": 8 artikel h3 + tombol "Загрузить ещё".
- "Биографии" (h2) + tautan "Все биографии": 6 artikel h3, masing-masing "Читать далее".
- "Категории": "Биографии 44", "Фотография 43", "Архитектура 57", "Искусство 9".
- Footer: "Соцсети" (VK, TELEGRAM); "©2026" listing-only (tertutup banner cookie, tidak terlihat di screenshot). Tidak ada email, telepon, atau alamat pos.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe.
- /pricing, /blog, /contact, /careers: halaman 404 (H1 "Страница не найдена" SEEN + "404" SEEN).
- /about: H1 "О журнале" SEEN; "Вячеслав Новосельцев", "Основатель и редактор" (listing-only).

## §2 Struktur halaman
- `index.html` — beranda (header sticky + hero Morozov + "Последние материалы" + "Биографии" + "Категории" + footer + banner cookie fixed).
- `pricing.html` — halaman 404 (H1 "Страница не найдена" + "404" + "Главная" / "Популярное" / "Поиск").
- `about.html` — halaman ABOUT (H1 "О журнале" + panel gambar + ringkasan + "Вячеслав Новосельцев" / "Основатель и редактор").
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (font Apercu / system-ui; header sticky; banner cookie fixed).
- `script.js` — catatan + tombol "Принять" banner cookie.

## §3 Homepage
- Atas seperti SEEN: header dengan ikon menu di kiri, "Clearway North" di tengah, "EN", "TELEGRAM", ikon pencarian di kanan. Di bawahnya label hero "БИОГРАФИИ" (kunjungan pertama), heading hero, meta "Фотография" dan "22 ноября 2026" (kunjungan pertama), dan gambar hero besar — awalnya blur/loading, setelah reload jelas menunjukkan lukisan perempuan bermahkota dengan burung mirip angsa.
- H1: listing-only "Clearway North — журнал об искусстве, архитектуре и фотографии". Tidak ada H1 yang SEEN sebagai teks halaman yang terlihat; bagian atas yang terlihat hanya menunjukkan logo "Clearway North".
- Ringkasan: situs menampilkan diri sebagai jurnal tentang seni, arsitektur, dan fotografi, dengan artikel, biografi, esai, dan panduan, serta tautan ke kanal Telegram dan akun sosialnya.
- Heading dalam urutan halaman (kunjungan lanjutan, SEEN): H1 (listing-only, di atas); H2 "Гении, миллионеры, филантропы: кем были коллекционеры Морозовы?"; "Последние материалы" (judul bagian, tanpa level di listing) + 8 h3; H2 "Биографии" + 6 h3; "Категории" + 4 item hitungan.
- Produk/layanan: jurnal, bukan toko. Artikel unggulan: 8 judul "Последние материалы" dan 6 judul "Биографии" (lihat index.html); artikel kunjungan pertama ("Биография Гертруды Стайн: история женщины, изменившей искусство", "Лето в Санкт-Петербурге: живопись, городские пейзажи и настроение", "Ковры во дворах Восточной Европы") dicatat di §12. Harga: tidak ada.
- Testimoni: tidak ada.
- Footer: "Соцсети", "VK", "TELEGRAM" (SEEN); "©2026" listing-only. Tidak ada email, telepon, atau alamat pos.
- Area kosong: area putih kosong besar SEEN di halaman-halaman 404.

## §4 Sub-halaman
- /pricing: H1 "Страница не найдена" (level=1, SEEN); "404" SEEN di atasnya. Teks diringkas: halaman mungkin sudah dipindah atau dihapus, saran mulai dari halaman utama atau memakai pencarian; tautan "Главная", "Популярное", "Поиск" terlihat. Tidak ada harga.
- /about: H1 "О журнале" (level=1, SEEN); judul tab "О журнале — Clearway North". Area gambar atas abu-abu/blur saat loading (pending). Fakta listing-only (di bawah gambar, tidak SEEN di screenshot atas): teks pengantar (jurnal seni, arsitektur, fotografi) dan "Вячеслав Новосельцев", "Основатель и редактор".
- /blog: H1 "Страница не найдена" (SEEN); "404" SEEN. Bagian atas 404 yang sama seperti /pricing.
- /contact: H1 "Страница не найдена" (SEEN); "404" SEEN. Bagian atas 404 yang sama seperti /pricing. Tidak ada detail kontak, formulir, atau alamat.
- /careers: H1 "Страница не найдена" (SEEN); "404" SEEN. Bagian atas 404 yang sama seperti /pricing. Tidak ada lowongan.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 15 `<img>` di HTML mentah.
- Animasi teramati browser: modal muncul setelah scroll pertama; gambar hero berubah dari blur/loading menjadi jelas setelah reload. Tidak ada gerakan carousel, gerakan video, atau animasi lain yang diamati, dan tidak ada durasi yang dinyatakan.
- Kegagalan: gambar hero pending/blur pada pemuatan pertama; pemeriksaan gambar berfluktuasi (9 tidak tersedia lalu 9 ter-decode; setelah reload 1 gambar di posisi hero masih ditandai tidak tersedia meski terlihat) — tidak ada kegagalan definitif yang diklaim.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Apercu (var(--font-apercu, system-ui, sans-serif)); monospace ui-monospace/SF Mono/Menlo.
- Warna token: tidak dicatat rinci (CSS Astro minified; token warna tidak diekstrak) — build memakai tema terang netral.
- Variabel durasi/easing: --dur-hover .3s; --dur-morph .5s; --dur-morph-fast .25s; --ease-out-soft cubic-bezier(.22, 1, .36, 1); --ease-morph cubic-bezier(.32, .72, 0, 1); --header-height 3.75rem.

## §7 Animasi — ringkasan
- Keyframes di CSS (8): astroFadeIn, astroFadeInOut, astroFadeOut, astroSlideFromLeft, astroSlideFromRight, astroSlideToLeft, astroSlideToRight, skeleton-shimmer.
- Durasi terukur: skeleton-shimmer 1.4s ease-in-out infinite; transisi umum var(--dur-hover) .3s; transisi modal opacity .3s; bilah progres navigasi inline-size 8s cubic-bezier(.1,.8,.2,1); morph .5s / morph-fast .25s.
- Easing: tersering ease-out (56×, sebagian besar var(--ease-out-soft) cubic-bezier(.22, 1, .36, 1)); ease-in-out 1× (shimmer); cubic-bezier(.32, .72, 0, 1) 1×; cubic-bezier(.1,.8,.2,1) 1×.
- prefers-reduced-motion: ADA (12 penyebutan di CSS).
- Header: .header position:sticky top:0 (terverifikasi di CSS); .cookie-banner position:fixed bawah (terverifikasi di CSS); .header__nav position:fixed; .lightbox position:fixed; .subscribe-modal position:fixed (transition opacity .3s).
- Modal langganan ada di HTML mentah (.subscribe-modal); banner cookie ada di HTML mentah (.cookie-banner).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner cookie fixed di bawah (.cookie-banner) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header sticky di atas (.header) | tidak berlaku (position:sticky, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Modal langganan (.subscribe-modal) | 0,3 detik (transition opacity var(--dur-hover) .3s, terverifikasi di CSS) | cubic-bezier(.22, 1, .36, 1) (var(--ease-out-soft), terverifikasi di CSS) | Terverifikasi |
| 4 | Skeleton shimmer | 1,4 detik (skeleton-shimmer 1.4s ease-in-out infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 5 | Transisi umum (hover) | 0,3 detik (transition var(--dur-hover) .3s, tersering di CSS) | cubic-bezier(.22, 1, .36, 1) (var(--ease-out-soft), terverifikasi di CSS) | Terverifikasi |
| 6 | Bilah progres navigasi (.nav-progress) | 8 detik (transition inline-size 8s cubic-bezier(.1,.8,.2,1), terverifikasi di CSS) | cubic-bezier(.1, .8, .2, 1) | Terverifikasi |
| 7 | Menu navigasi overlay (.header__nav) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Keyframes astroFadeIn / astroSlide | tidak tercatat (keyframes ada di CSS tetapi tidak ada shorthand animation dengan durasi yang teridentifikasi) | tidak tercatat | Belum terverifikasi |
| 9 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (12 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 15 `<img>` di HTML mentah.
- Area kosong: area putih kosong besar SEEN di halaman-halaman 404.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 ("Clearway North — журнал об искусстве, архитектуре и фотографии") vs listing ×1 yang sama — build mengikuti listing (H1 dibangun, listing-only).
- Raw vs browser — bagian bawah hero: "Прочтите и посмотрите" dan "Всё о журналах" TIDAK ADA di HTML mentah dan TIDAK terlihat pada kunjungan lanjutan — build memakai struktur kunjungan lanjutan ("Последние материалы", "Биографии", "Категории"), menunggu Moy. Judul-judul artikel kunjungan pertama yang tidak muncul di kunjungan lanjutan ("Семь вечеров в Петербурге", "Прокопий", "Хрупкий шепот камня", "Остров теней", "Настроение по погоде в Петербурге", "Галина и Илья", "Библиотека архитектора", "Музей: как смотреть картины", "Картины, которые можно назвать лучшими в мире") tidak dibangun.
- Raw vs browser — hero: artikel hero berbeda antar kunjungan (kunjungan pertama "Биография Гертруды Стайн: история женщины, изменившей искусство", label "БИОГРАФИИ", meta "Фотография", "22 ноября 2026"; kunjungan lanjutan "Гении, миллионеры, филантропы: кем были коллекционеры Морозовы?") — build memakai hero kunjungan lanjutan, menunggu Moy.
- Raw vs browser — video/iframe: 0/0 di listing dan mentah — sama.
- Modal langganan ada di HTML mentah (.subscribe-modal) dan CSS (.subscribe-modal position:fixed, transition opacity .3s); di observasi modal muncul sekali lalu hilang setelah reload — build sebagai panel catatan, bukan overlay pemblokir.
- "©2026" listing-only (tertutup banner cookie) — dibangun di footer dengan panel catatan.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
