# Prompt Final — Pica Collective Systems (batch 229, #1142)

Situs: https://picacollectivesystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: header putih, logo "Pica Collective Systems / строим digital" (huruf "i" bertitik hijau), nav Rusia, telepon +996 551 900 417, tombol hijau "получить консультацию"; H1 "Услуги интернет-маркетинга"; sub-copy; tombol "свяжитесь с нами".
- H2 "Наши ключевые услуги" + 7 layanan tanpa harga; judul seksi tanpa level heading ("Наши клиенты", "Наше агентство в цифрах", "Блог Pica Collective Systems", "Получите консультацию", "Контакты") sebagai teks; statistik 4/14/50+; H3 "О нас" listing-only + judul terlihat "Душевное digital-агентство"; 3 item blog; form konsultasi; footer lengkap + "Made on Tilda".
- /blog REAL (H1 "Блог Pica Collective Systems по интернет-маркетингу"); /pricing, /about, /contact, /careers 404 yang sama. Video 0, iframe 1 mentah. TANPA gerakan teramati.

## Struktur halaman
- `index.html` — homepage (header + H1 + 7 layanan + klien + statistik + tentang + blog + form konsultasi + footer).
- `about.html` — 404 yang sama (teks besar "Страница 404" + copy + "На главную" + gambar panel).
- `blog.html` — REAL top (H1 "Блог Pica Collective Systems по интернет-маркетингу" + sub ringkasan + form langganan + artikel pertama).
- `pricing.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, aksen hijau).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Header putih: logo "Pica Collective Systems / строим digital" kiri; nav "О НАС", "УСЛУГИ", "НАШИ КЛИЕНТЫ", "БЛОГ", "КОНТАКТЫ", "СТАЖИРОВКА"; kanan "+996 551 900 417" + ikon Facebook/Instagram + tombol hijau "получить консультацию".
- Main: logo besar lagi; H1 "Услуги интернет-маркетинга"; sub-copy; tombol "свяжитесь с нами"; H2 "Наши ключевые услуги" + 7 layanan; "Наши клиенты" + panel logo; "Наше агентство в цифрах" + statistik 4/14/50+; H3 "О нас" listing-only + "Душевное digital-агентство" + ringkasan; "Блог Pica Collective Systems" + 3 item + "Больше статей"; "Получите консультацию" + form; "Контакты" + footer.
- Gambar: 2 decoded, 0 pending, 0 unavailable di atas setelah reload.

## Sub-halaman
- /pricing, /about, /contact, /careers: 404 yang sama — teks besar "Страница 404" (level heading tidak tercatat, dibangun sebagai teks + catatan) + copy + tombol hijau "На главную" + gambar pria berjas (panel). Tab title "Error 404".
- /blog: REAL — H1 "Блог Pica Collective Systems по интернет-маркетингу" + sub ringkasan + "Ваш e-mail" + "Подписаться" + artikel pertama "30 идей для контент-плана в Instagram (Инфографика)" + "Читать". Tab title "Блог Pica Collective Systems.digital по интернет маркетингу".

## Media dan animasi — ringkasan
- Video: 0. Iframe: 1 mentah (0 di listing). Gambar mentah: 14 `<img>`.
- Animasi terukur (terminal): 2 @picacollectivesystems; t-arrow-bottom 1.7s ease infinite; t-menuwidgeticons__pulse-anim .6s/.7s; transisi transform .3s ease-in-out, opacity .3s ease-in-out, opacity .7s, all .2s ease-in-out; loader TIDAK ADA; header .t228 position:static; TANPA gerakan teramati di browser.

## Warna dan tipografi (terukur dari terminal)
- Font: Roboto, Arial, "tfutura".
- Warna: latar putih #ffffff; teks hitam #000000; aksen hijau #94c14e; abu-abu #3d3d3d.
- `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://picacollectivesystems.example — dicek terminal 29 Nov 2026, homepage 120.413 byte, CSS: 8 file Tilda, total 26.381 karakter.
- Font: Roboto, Arial, "tfutura".
- Warna token: latar putih #ffffff; teks hitam #000000; aksen hijau #94c14e; abu-abu #3d3d3d.
- Durasi & easing: t-arrow-bottom 1.7s ease infinite; t-menuwidgeticons__pulse-anim .6s/.7s (tanpa easing — default CSS ease); transisi transform .3s ease-in-out, opacity .3s ease-in-out, opacity .7s, all .2s ease-in-out; 2 @picacollectivesystems.
- Layout & mobile: header .t228 position:static; position:fixed di CSS hanya untuk popup/tombol tutup/widget error/carrier blok Tilda; `prefers-reduced-motion` TIDAK ADA (0 aturan).
- Raw: H1 ×1; H2 ×1; H3 ×1; 0 `<video>`; 1 `<iframe>`; 14 `<img>`; title mentah "Digital-агентство" (cocok).
- Yang BELUM TERAMATI: tidak ada — semua nilai di atas terukur; gerakan homepage tidak teramati di browser.

## Catatan dan perbedaan
- **Tab title:** homepage "Digital-агентство"; /pricing, /about, /contact, /careers "Error 404"; /blog "Блог Pica Collective Systems.digital по интернет маркетингу".
- **Redirect:** tidak ada redirect di keenam halaman.
