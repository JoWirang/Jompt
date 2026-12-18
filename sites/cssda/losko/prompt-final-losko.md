# Prompt Final — Clearway North (batch 244, #1217)

Situs: https://clearwaynorth.example Observasi visual 29 Nov 2026 (dua kunjungan); inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://clearwaynorth.example — judul "Clearway North — журнал об искусстве, архитектуре и фотографии".
- Header sticky di atas (ikon menu, "Clearway North", "EN", "TELEGRAM", ikon pencarian). Banner cookie fixed di bawah (teks Yandex.Metrica + "Подробнее" + "Принять"), tidak ditutup.
- Modal "Ковры во дворах Восточной Европы" ("9 фото", "Читать далее в Telegram", "Подписаться", "×") muncul setelah scroll pertama (kunjungan pertama) dan memblokir scrolling; TIDAK muncul lagi pada kunjungan lanjutan.
- H1 beranda: listing-only "Clearway North — журнал об искусстве, архитектуре и фотографии".
- Hero (kunjungan lanjutan): H2 "Гении, миллионеры, филантропы: кем были коллекционеры Морозовы?" + "Читать далее". "Последние материалы": 8 artikel h3 + "Загрузить ещё". "Биографии" (h2) + "Все биографии": 6 artikel h3 + "Читать далее". "Категории": "Биографии 44", "Фотография 43", "Архитектура 57", "Искусство 9".
- Footer: "Соцсети" (VK, TELEGRAM); "©2026" listing-only. Video/iframe: 0 video, 0 iframe.
- /pricing, /blog, /contact, /careers: halaman 404 (H1 "Страница не найдена" SEEN + "404" SEEN). /about: H1 "О журнале" SEEN; "Вячеслав Новосельцев", "Основатель и редактор" (listing-only).

## Struktur halaman
- `index.html` — beranda (header sticky + hero Morozov + "Последние материалы" + "Биографии" + "Категории" + footer + banner cookie fixed).
- `pricing.html` — halaman 404 (H1 "Страница не найдена" + "404" + "Главная" / "Популярное" / "Поиск").
- `about.html` — halaman ABOUT (H1 "О журнале" + panel gambar + ringkasan + "Вячеслав Новосельцев" / "Основатель и редактор").
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (font Apercu / system-ui; header sticky; banner cookie fixed).
- `script.js` — catatan + tombol "Принять" banner cookie.

## Homepage
- Header sticky + hero (H1 listing-only + H2 Morozov + "Читать далее" + panel catatan modal dan hero kunjungan pertama) + "Последние материалы" (8 h3 + "Загрузить ещё") + "Биографии" (h2 + "Все биографии" + 6 h3 + "Читать далее") + "Категории" (4 hitungan) + ringkasan jurnal + footer ("Соцсети" VK/TELEGRAM + "©2026" + panel catatan) + banner cookie fixed.
- Ringkasan: Clearway North adalah jurnal tentang seni, arsitektur, dan fotografi — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /blog, /contact, /careers: masing-masing halaman 404 yang sama (H1 "Страница не найдена" + "404" + ringkasan + "Главная" / "Популярное" / "Поиск").
- /about: H1 "О журнале" + panel gambar (abu-abu/blur saat loading) + ringkasan + nama/ peran pendiri (listing-only).

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 15 `<img>` mentah.
- Animasi teramati browser: modal muncul setelah scroll pertama; gambar hero blur lalu jelas setelah reload. Tidak ada durasi yang dinyatakan.
- Area kosong: area putih kosong besar SEEN di halaman-halaman 404.

## Warna dan tipografi (terukur dari terminal)
- Font: Apercu (var(--font-apercu, system-ui, sans-serif)). Variabel: --dur-hover .3s; --dur-morph .5s; --dur-morph-fast .25s; --ease-out-soft cubic-bezier(.22, 1, .36, 1); --ease-morph cubic-bezier(.32, .72, 0, 1).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwaynorth.example — dicek terminal 29 Nov 2026, homepage 44.396 byte, CSS 1 file (index.DeFPzw-A.css, 45.247 karakter) + 1 blok inline `<style>` (969 karakter), total 46.216 karakter.
- Font: Apercu (var(--font-apercu, system-ui, sans-serif)); monospace ui-monospace/SF Mono/Menlo.
- Warna token: tidak dicatat rinci (CSS Astro minified).
- Elemen utama: `.cookie-banner { position:fixed; inset-block-end:0; ... }`; `.header { position:sticky; inset-block-start:0; ... }`; `.header__nav { position:fixed; ... }`; `.subscribe-modal { position:fixed; ...; transition:opacity var(--dur-hover) var(--ease-out-soft), visibility var(--dur-hover) }`; `.nav-progress { position:fixed; inset-block-start:0; ...; transition:inline-size 8s cubic-bezier(.1,.8,.2,1), opacity .2s var(--ease-out-soft) }`; H1 mentah ×1; video mentah 0; iframe mentah 0; img mentah 15.
- Durasi & easing: skeleton-shimmer 1.4s ease-in-out infinite; transisi umum var(--dur-hover) .3s; morph .5s / morph-fast .25s; var --dur-hover .3s, --dur-morph .5s, --dur-morph-fast .25s, --ease-out-soft cubic-bezier(.22, 1, .36, 1), --ease-morph cubic-bezier(.32, .72, 0, 1); keyframes: astroFadeIn, astroFadeInOut, astroFadeOut, astroSlideFromLeft, astroSlideFromRight, astroSlideToLeft, astroSlideToRight, skeleton-shimmer; easing tersering ease-out (56×).
- Layout & mobile: --header-height 3.75rem; prefers-reduced-motion ADA (12 penyebutan di CSS).
- Yang BELUM TERAMATI: durasi shorthand animation untuk keyframes astroFadeIn/astroSlide (tidak ada shorthand dengan durasi yang teridentifikasi); "Прочтите и посмотрите" dan "Всё о журналах" tidak ada di HTML mentah (menunggu Moy, §12).
