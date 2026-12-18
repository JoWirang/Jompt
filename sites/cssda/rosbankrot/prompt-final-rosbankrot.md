# Prompt Final — Bridgeport Pay Plus (batch 246, #1227)

Situs: https://bridgeportpayplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — Tilda).

## Ringkasan
- Homepage: https://bridgeportpayplus.example — judul "Юридическая компания «Росбанкрот»". Tidak ada redirect.
- Panel chat muncul tanpa klik selama scrolling ("Здравствуйте! Я могу вам чем-то помочь?", "Введите сообщение", header "Иванова Наталья" + "Онлайн"), tidak pernah ditutup, menutupi sebagian footer kanan.
- Tidak ada banner cookie, modal, sign-in wall, atau bot check yang SEEN.
- Header putih fixed (logo "РОСБАНКРОТ", navigasi, "8 800 505 68 68", "Заказать звонок"); gelembung chat biru kanan bawah; tombol bundar hijau kedua dari langkah scroll ke-9.
- Home TIDAK bekerja; reload memulihkan posisi scroll footer yang sama (panel chat menciut jadi gelembung biru).
- H1: TIDAK ADA — teks hero "Утопаете в кредитах? Спасение есть!" adalah teks biasa, bukan H1.
- Heading (semua H2): "Мы избавляем от долгов и берем на себя ответственность"; "Два принципа нашей работы"; "Подготовка пакета документов и подача в суд" (listing-only); "Главные причины банкротства россиян"; "Гарантии"; "Сразу после процедуры вы имеете право:"; "Наслаждайтесь жизнью без долгов!"; "Давайте развеем мифы о банкротстве"; "Наши специалисты"; "Готовы избавиться от долгов?".
- Produk/layanan: "Решим проблему или вернем деньги"; "Простота процедуры банкротства"; promo "Пакет Юридическая и физическая защита от коллекторов в подарок" ("до конца 2026 года"); penyebab "Автокредит", "Микрозаймы", "Ипотека", "Кредитные карты"; jaminan "Прозрачность", "Спокойствие", "Безопасность", "Легальность"; spesialis "Сергей Селин".
- Statistik SEEN: "10 лет", "15000", "100% сохранили". Pertanyaan mitos (5). Formulir: "Фамилия", "Имя", "Отчество", "+7", "Регион".
- Footer: "8 800 505 68 68"; "© Росбанкрот, 2025"; tidak ada email/alamat pos.
- Testimoni: tidak ada. Video: 0/0 mentah. Iframe: 2 di listing (Botfaqtor + JivoSocial, dibuat JS), 0 mentah.
- /pricing: H1 "Тарифы Росбанкрот" SEEN + tarif "Пенсионный*" 80,000 руб / 8,000 руб/мес, "Оптимальный" 100,000 руб / 10,000 руб/мес, "Максимальный" 150,000 руб / 15,000 руб/мес. /about /blog /contact /careers: halaman 404 tanpa H1.

## Struktur halaman
- `index.html` — beranda (header fixed + hero biru solid + statistik + Dua prinsip + dokumen + penyebab + Garansi + setelah prosedur + Nikmati hidup + mitos + spesialis + formulir + footer + panel chat).
- `pricing.html` — H1 "Тарифы Росбанкрот" SEEN + kartu tarif + "Включено во все тарифы".
- `about.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `blog.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `contact.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `careers.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `style.css` — gaya (header fixed; hero biru; panel chat fixed).
- `script.js` — catatan.

## Homepage
- Header fixed putih + hero biru solid (teks "Утопаете в кредитах? Спасение есть!" teks biasa + ringkasan + tombol kuning "Заказать звонок") + "Мы избавляем от долгов и берем на себя ответственность" (H2 + statistik "10 лет", "15000", "100% сохранили") + "Два принципа нашей работы" (H2) + "Подготовка пакета документов и подача в суд" (H2, listing-only) + "Главные причины банкротства россиян" (H2 + kartu penyebab) + "Гарантии" (H2) + "Сразу после процедуры вы имеете право:" (H2) + "Наслаждайтесь жизнью без долгов!" (H2 + panel berlabel "Смотреть ролик") + "Давайте развеем мифы о банкротстве" (H2 + 5 pertanyaan) + "Наши специалисты" (H2 + "Сергей Селин") + "Готовы избавиться от долгов?" (H2 + formulir + panel berlabel iframe) + footer + panel chat.
- Ringkasan: pengunjung diajak meninggalkan nomor telepon untuk mendapat konsultasi, diskon 10% atau peluang bangkrut gratis — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing: H1 "Тарифы Росбанкрот" SEEN + "Пенсионный*" 80,000 руб / 8,000 руб/мес + "Оптимальный" 100,000 руб / 10,000 руб/мес + "Максимальный" 150,000 руб / 15,000 руб/мес (sebagian SEEN) + "Включено во все тарифы".
- /about, /blog, /contact, /careers: masing-masing halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 2 di listing; 0 mentah (widget dibuat JS — panel berlabel). Gambar: 42 `<img>` mentah.
- Gerakan: tidak ada video autoplay, gerakan carousel, atau animasi hitung yang jelas diamati; konten muncul seiring scrolling; panel chat membuka/melebar selama scrolling. Tidak ada durasi yang dinyatakan.
- Loading: 0 gambar pending dan 0 tidak tersedia di setiap screenshot; pita biru solid tinggi tanpa teks/gambar SEEN antara hero dan seksi statistik pada langkah scroll pertama.

## Warna dan tipografi (terukur dari terminal)
- Font: 'ProximaNova' (Arial fallback); Roboto; tfutura.
- Warna: biru gelap #24345e; biru terang #5983eb; hijau #199c68; merah #f95d51.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (teramati di browser) | tidak tercatat (header fixed teramati di browser; tidak ada aturan position header di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 2 | Panel chat muncul saat scroll | tidak tercatat (panel chat muncul selama scrolling; durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 3 | Animasi fadeInUp .7s | 0,7 detik (animation:fadeInUp .7s cubic-bezier(.22,.65,.2,1), terverifikasi di CSS) | cubic-bezier(.22, .65, .2, 1) | Terverifikasi |
| 4 | Animasi fade-in .7s | 0,7 detik (animation:fade-in .7s, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Animasi fade-out .4s | 0,4 detik (animation:fade-out .4s, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Spinner submit (t-submit-spinner .6s linear) | 0,6 detik (animation:t-submit-spinner .6s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi umum (all .4s) | 0,4 detik (transition:all 0.4s cubic-bezier(0,0,0.8,1.0), terverifikasi di CSS) | cubic-bezier(0, 0, 0.8, 1.0) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 2 `<iframe>` di listing vs 0 di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bridgeportpayplus.example — dicek terminal 29 Nov 2026, homepage 783.238 byte (Tilda), CSS 7 file (158.430 karakter; tilda-animation-2.0 22.920, tilda-forms-1.0 56.944, tilda-grid-3.0 4.514, tilda-menu-widgeticons-1.0 3.681, tilda-menusub-1.0 5.016, tilda-popup-1.1 1.724, tilda-blocks-page22144959 63.624) + 71 blok inline `<style>` (432.403 karakter), total 590.833 karakter.
- Font: 'ProximaNova' (Arial fallback); Roboto; tfutura.
- Warna token: biru gelap #24345e; biru terang #5983eb; hijau #199c68; merah #f95d51; abu #262626 / #292929 / #f8f8f8.
- Elemen utama: situs Tilda; header fixed teramati di browser — aturan position header tidak ditemukan di CSS yang diambil; `.t396__artboard { position:relative; width:100%; height:100vh }`; H1 mentah ×0; video mentah 0; iframe mentah 0 (listing 2 — widget Botfaqtor + JivoSocial dibuat JS; skrip keduanya ada di HTML mentah); img mentah 42; literal "USD" ×0 di HTML mentah.
- Durasi & easing: fadeInUp .7s cubic-bezier(.22,.65,.2,1); fadeInDown/Left/Right .7s cubic-bezier(.22,.65,.2,1); fadeInLeftGradient/RightGradient 1s cubic-bezier(.22,1,.36,1); fade-in .7s; fade-out .4s; t-submit-spinner .6s/.7s linear infinite; t-menuwidgeticons__pulse-anim .6s/.7s; slideUpMobile .5s forwards; letterBounceInUp .36s ease-out; transisi all 0.4s cubic-bezier(0,0,0.8,1.0); all .2s; 0.3s ease-in-out; easing tersering ease-in-out ×933.
- Layout & mobile: Tilda grid; artboard 100vh.
- Yang BELUM TERAMATI: aturan position header di CSS yang diambil; durasi munculnya panel chat; interval hitung statistik; tidak ada prefers-reduced-motion di CSS.
