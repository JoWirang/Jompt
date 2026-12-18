# Spesifikasi — Pica Collective Systems (batch 229, #1142)

Situs: https://picacollectivesystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header putih; logo "Pica Collective Systems / строим digital" (huruf "i" bertitik hijau); nav "О НАС"/"УСЛУГИ"/"НАШИ КЛИЕНТЫ"/"БЛОГ"/"КОНТАКТЫ"/"СТАЖИРОВКА"; telepon header +996 551 900 417; ikon Facebook/Instagram; tombol hijau "получить консультацию". Logo besar "Pica Collective Systems / строим digital" muncul lagi di bawah header; H1 "Услуги интернет-маркетинга"; sub-copy "Мы помогаем компаниям увеличивать доход с помощью инструментов продвижения в интернете."; tombol hijau "свяжитесь с нами". Tautan "Skip to main content" / "To main content" ada di listing.
- Listing homepage: H1 ×1, H2 ×1 ("Наши ключевые услуги"), H3 ×1 ("О нас" — listing-only; judul terlihat "Душевное digital-агентство"). Judul seksi tanpa level heading: "Наши клиенты", "Наше агентство в цифрах", "Блог Pica Collective Systems", "Получите консультацию", "Контакты" — dibangun sebagai teks + catatan.
- Scroll: 9 kali PageDown bergerak mulus sampai footer; Home kembali ke atas; reload tanpa varian.
- Layanan: 7 layanan tanpa harga ("Контекстная реклама в Google и Яндекс", "SMM", "Таргетированная реклама", "Дизайн баннеров для рекламы в интернете", "Медийная реклама", "Разработка landing-page", "e-mail рассылка").
- Statistik: 4 tahun / 14 karyawan / 50+ perusahaan. Blog homepage: 3 item (30 идей Instagram, Pica Collective Systems.dobro, кейс 20$ → 650 лидов). Form konsultasi (Ваше имя/Ваш E-mail/Ваш телефон/Укажите сайт... + "Отправить").
- /blog REAL (H1 "Блог Pica Collective Systems по интернет-маркетингу", artikel pertama "30 идей для контент-плана в Instagram (Инфографика)" + "Читать"). /pricing, /about, /contact, /careers: 404 yang sama (heading "Страница 404" + copy + "На главную" + gambar pria berjas; gambar sempat pending/blur di load pertama /pricing).
- Video 0, iframe 0 di listing; 0 video / 1 iframe mentah. TANPA gerakan teramati. Footer: +996 551 900 417 / +996 704 900 417 / hello@picacollectivesystems.example / г. Бишкек / мкр. Асанбай 27/1, ololohausOrmokhan, 1 этаж, 16 кабинет / "Время работы: ежедневно с 9.00 до 20.00" / "Made on Tilda".

## §2 Struktur halaman
- `index.html` — homepage (header + H1 + 7 layanan + klien + statistik + tentang + blog + form konsultasi + footer).
- `about.html` — 404 yang sama (teks besar "Страница 404" + copy + "На главную" + gambar panel).
- `blog.html` — REAL top (H1 "Блог Pica Collective Systems по интернет-маркетингу" + sub ringkasan + form langganan + artikel pertama).
- `pricing.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, aksen hijau).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header (putih): logo "Pica Collective Systems / строим digital" kiri; nav tengah "О НАС", "УСЛУГИ", "НАШИ КЛИЕНТЫ", "БЛОГ", "КОНТАКТЫ", "СТАЖИРОВКА"; kanan "+996 551 900 417", ikon Facebook dan Instagram, tombol hijau "получить консультацию".
- Main: logo besar "Pica Collective Systems / строим digital" lagi; H1 "Услуги интернет-маркетинга"; sub-copy "Мы помогаем компаниям увеличивать доход с помощью инструментов продвижения в интернете."; tombol "свяжитесь с нами".
- H2 "Наши ключевые услуги" + 7 layanan (tanpa harga); deskripsi singkat layanan pertama dikutip ("Реклама в поиске Google и Яндекс, баннерная реклама на сайтах партнерах Google и Яндекс, баннеры в мобильных приложениях, реклама в Youtube."; media "Lalafo.kg, Krysha.kz, Avito.ru и тд."); "Вы можете позвонить или написать нам, мы расскажем подробнее об услугах".
- "Наши клиенты" (teks, bukan heading) + "Мы любим свою работу и наших клиентов" + logo klien sebagai panel (tidak ada nama klien yang terbaca).
- "Наше агентство в цифрах" (teks, bukan heading) + statistik 4 / 14 / 50+ beserta labelnya.
- H3 "О нас" (listing-only) + judul terlihat "Душевное digital-агентство" (teks) + ringkasan (tim lama di pasar periklanan Kyrgyzstan; bekerja di Kyrgyzstan, Kazakhstan, Rusia, Ukraina; mengubah algoritma/pendekatan/struktur sendiri; memilih solusi terbaik; pendekatan orisinal).
- "Блог Pica Collective Systems" (teks, bukan heading) + ringkasan pengantar blog + 3 item blog (tanggal + judul) + "Больше статей".
- "Получите консультацию" (teks, bukan heading) + "Оставьте свои контактные данные, мы с вами свяжемся и подробно проконсультируем (это бесплатно):" + form (Ваше имя, Ваш E-mail, Ваш телефон, Укажите сайт или социальные сети компании, "Отправить").
- "Контакты" (teks, bukan heading) + footer kontak lengkap + "Made on Tilda" (bilah hitam).
- Gambar: 2 gambar HTML terdekod, 0 pending, 0 unavailable di atas setelah reload.

## §4 Sub-halaman
- /pricing: 404 — judul besar "Страница 404" (level heading tidak tercatat — dibangun sebagai teks + catatan), copy "Кажется Вы немного заблудились(", "Страница которую Вы запрашиваете не найдена. Возможно, страница была перенесена или удалена.", "Не переживайте! Мы укажем путь домой.", tombol hijau "На главную", gambar pria berjas (panel). Gambar sempat pending/blur di load pertama /pricing. Tab title "Error 404".
- /about: 404 yang sama dengan /pricing. Tab title "Error 404".
- /blog: REAL — header/nav sama dengan homepage ("БЛОГ" bergaris bawah/aktif); hero di atas foto tangan dengan ponsel dan laptop; H1 "Блог Pica Collective Systems по интернет-маркетингу"; sub-copy (ringkasan: blog bercerita tentang alat pemasaran digital, kasus, dan rekomendasi praktis, jujur tentang keberhasilan dan kegagalan, ajakan berlangganan); kolom email "Ваш e-mail" + tombol hijau "Подписаться"; artikel pertama "30 идей для контент-плана в Instagram (Инфографика)" + "Читать"; footer sama dengan homepage. Tab title "Блог Pica Collective Systems.digital по интернет маркетингу".
- /contact: 404 yang sama dengan /pricing (kontak hanya ada di homepage/footer). Tab title "Error 404".
- /careers: 404 yang sama dengan /pricing. Tab title "Error 404".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah.
- Gambar mentah: 14 `<img>`.
- Animasi terukur (terminal): 2 @picacollectivesystems (t-arrow-bottom 1.7s ease infinite; t-menuwidgeticons__pulse-anim .6s/.7s); transisi transform .3s ease-in-out, opacity .3s ease-in-out, opacity .7s, all .2s ease-in-out.
- Tidak ada elemen loader di HTML mentah (kemunculan kata "loader" hanya handler galat CSS "this.loaderr='y'").
- Gerakan teramati (browser): TIDAK ADA gerakan — tidak ada animasi saat scroll, di atas, maupun setelah reload; durasi tidak diukur.
- Header: menu .t228 position:static (terverifikasi di CSS).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Roboto, Arial, "tfutura".
- Warna: latar putih #ffffff; teks hitam #000000; aksen hijau #94c14e; abu-abu #3d3d3d.
- `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: 2 — t-arrow-bottom (1.7s ease infinite), t-menuwidgeticons__pulse-anim (.6s/.7s).
- Transisi: transform .3s ease-in-out; opacity .3s ease-in-out; opacity .7s (tanpa easing — default CSS ease); all .2s ease-in-out; -webkit-transform .3s ease-in-out.
- Loader: TIDAK ADA elemen loader di HTML mentah.
- Header: .t228 position:static (terverifikasi di CSS); position:fixed di CSS hanya untuk popup, tombol tutup popup, widget error, dan carrier blok Tilda — bukan header.
- `prefers-reduced-motion`: TIDAK ADA (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi t-arrow-bottom | 1,7 detik | ease | Terverifikasi |
| 2 | Animasi t-menuwidgeticons__pulse-anim | 0,6 detik / 0,7 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi transform | 0,3 detik | ease-in-out | Terverifikasi |
| 4 | Transisi opacity | 0,3 detik | ease-in-out | Terverifikasi |
| 5 | Transisi all | 0,2 detik | ease-in-out | Terverifikasi |
| 6 | Transisi opacity (tanpa easing) | 0,7 detik | ease (default CSS) | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah. Gambar mentah: 14 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada teks testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga — tidak ada produk dan tidak ada harga di mana pun di homepage.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 120.413 byte; H1 ×1 ("Услуги интернет-маркетинга" — cocok dengan listing browser); H2 ×1; H3 ×1; 0 `<video>`; 1 `<iframe>`; 14 `<img>`; title mentah "Digital-агентство" (cocok dengan tab title browser). CSS: 8 file Tilda, total 26.381 karakter.
- **Raw vs browser — iframe:** 0 di listing browser vs 1 mentah.
- **Tab title:** homepage "Digital-агентство"; /pricing, /about, /contact, /careers "Error 404"; /blog "Блог Pica Collective Systems.digital по интернет маркетингу".
- **Redirect:** tidak ada redirect di keenam halaman.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
