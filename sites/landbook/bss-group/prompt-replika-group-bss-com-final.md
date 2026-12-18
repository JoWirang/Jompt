# Final Replica Prompt 1:1 — Meridian Studio West

- **URL:** https://meridianstudiowest.example
- **SITE TYPE:** Corporate site — surveyor & inspection services company (Meridian Studio West), Ukrainian-language site for agricultural trade inspections across Europe
- **Observation date:** 27 Nov 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 16 inspection report (laporan-inspeksi-batch-16-dps.md) + replika-group-bss-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Meridian Studio West at https://meridianstudiowest.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Ukrainian (Cyrillic) text stays exactly as in the specification. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. The second form area's fields read "Name" and "Email" in the page text while the on-screen labels seen were "ПІБ" and "ВАШ НОМЕР" — record both sides as in the specification; do not reconcile them.
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("250+", "15M+", "1000+", "0+", "30+ РОКІВ", "+38 (073) 004-04-55", "+371 25-446-902", "© 2025, Meridian Studio West", timeline years 2018–2026). The three statistics count up from "0+" with real JavaScript; the fourth statistic stays "0+" — NEVER invent its final counted value.
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie banner — do not add one. The small white rectangular overlay seen in one footer screenshot is NOT built (its text was unreadable).
5. DO NOT CHANGE THE INTERACTION MODEL. The statistics count up when scrolled into view; the hero headline fades/slides in on load; sections fade/slide in on scroll. Hovering the nav link "Про нас" or the hero call button produced NO visible change — build them still, with no hover effect.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The verified animations are: the hero headline fade/slide-in (letters split singly), the statistics count-up, and the section fade/slide-in on scroll. The hero photograph appearing, the nav hover, the call-button hover and any marquee/carousel/loop are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero photograph (grain silos and a wheat field, blue-grey tint) is a labelled placeholder panel, never an invented image; the Europe map is a labelled placeholder; client logos are labelled placeholders (only the name "COFCO" was recorded in one tile).
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The fourth statistic's final value stays "0+"; the cut-off port names stay cut off at the cut point.
15. THE CONTRADICTIONS stay as-is on both sides: "Name"/"Email" in the page text vs "ПІБ"/"ВАШ НОМЕР" seen on screen.
16. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Meridian Studio West

- **URL:** https://meridianstudiowest.example
- **JENIS SITUS:** Situs perusahaan jasa survei & inspeksi (surveyor & inspection services) — Meridian Studio West, perusahaan internasional di sektor agraris / perdagangan Eropa
- **Tanggal observasi:** 27 Nov 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 16 (laporan-inspeksi-batch-16-dps.md) — bagian No. 276
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Meridian Studio West
- URL: https://meridianstudiowest.example
- Jenis situs: Situs perusahaan — jasa survei dan inspeksi independen (surveyor & inspection services) untuk perdagangan agraris di seluruh Eropa; layanan: inspeksi kapal/vagon, penyimpanan, kontrol kualitas, analisis laboratorium, fumigasi, sertifikasi, audit gudang
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Load pertama: hero awalnya kosong (biru gelap pekat), headline, sub-teks dan tombol baru terlihat setelah menunggu sekitar 5 detik, sementara foto hero besar masih loading. Load kedua (reload): headline dan tombol hero langsung terlihat; statistik di page text terbaca "0+" di atas sebelum count-up berjalan. Tidak ada loading screen berteks, tidak ada cookie banner, tidak ada login gate dan tidak ada age gate pada kedua load.

## 2. PETA SITUS

- Homepage: https://meridianstudiowest.example
- Halaman kedua yang dibuka: About — https://meridianstudiowest.example
- Navigasi header (bar putih di atas): logo "BSSGROUP", "Головна", "Про нас", "Послуги", "Кар'єра", "Мережа", "Контакти", ikon WhatsApp / Telegram / Viber, dan tombol bundar gelap "UA" (pemilih bahasa). Ada juga kontrol "Select Language / UA / EN / UA" di page text.
- Tidak ada login gate dan tidak ada age gate. Tidak ada cookie banner yang terlihat.

## 3. PALET WARNA

- Hero dan footer: biru gelap pekat (navy-blue sangat gelap)
- Latar halaman di luar hero/footer: putih
- Teks headline: putih
- Teks body: biru-abu-abu pucat
- Aksen: kuning mustard / emas — untuk item menu aktif, tombol call, dan aksen kecil
- Logo dan heading: biru-abu-abu gelap
- Foto hero: foto silo gandum dan ladang gandum dengan rona biru-abu-abu
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Headline: huruf kapital besar, tebal, condensed (huruf sempit)
- Body: sans-serif polos, ukuran lebih kecil
- Logo: huruf "BSS" serif gaya lama, tinggi dan sempit, dengan "GROUP" di sampingnya dalam huruf kapital tipis dan tinggi
- Tidak ada nama font yang dipublikasikan; di build pakai keluarga generik (sans-serif untuk body/headline, serif untuk logo "BSS").

## 5. LAYOUT UMUM

- Header bar putih di atas dengan logo kiri, menu tengah, ikon sosial + tombol bahasa kanan
- Hero layar penuh di atas foto silo/ladang gandum (rona biru-abu-abu), teks putih di atasnya
- Strip statistik di bawah hero
- Section-section konten di atas latar putih, heading biru-abu-abu gelap
- Footer biru gelap pekat
- Lebar konten: tidak tercatat; satu kolom dengan section-section berurutan vertikal

## 6. URUTAN SECTION PER HALAMAN

### Homepage
1. Header (bar putih) — logo "BSSGROUP", menu, ikon sosial, tombol "UA"
2. Hero — foto silo gandum + headline "СЮРВЕЙЕРСЬКІ ТА ІНСПЕКЦІЙНІ ПОСЛУГИ" + sub-teks + tombol "ЗАМОВИТИ ДЗВІНОК" dan "ПРО НАС"
3. Statistik — "250+", "15M+", "1000+", dan statistik keempat "0+" (nilai akhir tidak terlihat)
4. "ПРО НАС" / "30+ РОКІВ" / "ДОСВІДУ"
5. "ПОСЛУГИ Meridian Studio West" — 8 kartu layanan
6. "ЧОМУ ОБИРАЮТЬ Meridian Studio West" — 8 item
7. "НАША МЕРЕЖА" — peta Eropa + daftar lokasi
8. "НАШІ КЛІЄНТИ" — logo klien (nama "COFCO" terlihat di satu tile)
9. "ЗАМОВИТИ ДЗВІНОК" — form (field "ПІБ" dan "ВАШ НОМЕР") + area form kedua di bawah
10. Footer (biru gelap pekat) — "BSSGROUP", menu, "КОНТАКТИ", "СОЦ.МЕРЕЖИ", "Умови та положення", "Політика конфіденційності", "Угору", "© 2025, Meridian Studio West", "Веб-сайт створений Worth"

### Halaman kedua — About (https://meridianstudiowest.example)
1. Hero (foto silo/ladang yang sama) — "Про нас" / "Надаємо комплексні інспекційні рішення в агросфері."
2. "ПРО КОМПАНІЮ" — paragraf perusahaan
3. "ЕТАПИ РОЗВИТКУ Meridian Studio West" — timeline tahun 2018–2026
4. "НАШІ ПАРТНЕРИ" / "СТАНЬТЕ НАШИМ ПАРТНЕРОМ"
5. "ПЕРЕВАГИ" — 7 item manfaat (muncul dua kali di page text)
6. "АКРЕДИТАЦІЇ" — GAFTA, FOSFA, keanggotaan Ukrainian Grain Association

## 7. PER SECTION

### 7.1 Header (bar putih, paling atas)
- Logo "BSSGROUP" di kiri; menu "Головна", "Про нас", "Послуги", "Кар'єра", "Мережа", "Контакти"; ikon WhatsApp / Telegram / Viber; tombol bundar gelap "UA".
- Kontrol "Select Language / UA / EN / UA" juga ada di page text.

### 7.2 Hero (foto silo gandum, rona biru-abu-abu)
- Teks, verbatim:
  - Headline: "СЮРВЕЙЕРСЬКІ ТА ІНСПЕКЦІЙНІ ПОСЛУГИ"
  - "Незалежні інспекції по всій Європі."
  - "Ми гарантуємо якість, надійність та відповідність міжнародним стандартам."
- Tombol: "ЗАМОВИТИ ДЗВІНОК" dan "ПРО НАС".
- Headline dipecah menjadi huruf-huruf tunggal di page text; fade/slide masuk setelah load pertama (muncul setelah menunggu); pada reload langsung terlihat.

### 7.3 Statistik
- Teks, verbatim:
  - "250+" / "КЛІЄНТІВ"
  - "15M+" / "ТОНН ІНСПЕКТОВАНО"
  - "1000+" / "ІНСПЕКЦІЙ"
  - Statistik keempat terbaca "0+" di page text sebelum count-up berjalan, label di page text "НАШИХ СПІВРОБІТНИКІВ" — nilai akhir yang dihitung dari statistik keempat ini TIDAK terlihat.
- Keempat statistik mulai dari "0+" dan menghitung naik (count-up) ke 250+, 15M+ dan 1000+ saat di-scroll ke dalam viewport. Di build, tiga statistik pertama memakai JS count-up sungguhan (mulai "0+", naik ke nilai akhir); statistik keempat ditampilkan "0+" seperti yang teramati di page text — nilai akhirnya TIDAK dikarang (lihat §12).

### 7.4 "ПРО НАС" / "30+ РОКІВ" / "ДОСВІДУ"
- Teks, verbatim:
  - "Meridian Studio West — міжнародна компанія, яка мінімізує ризики та забезпечує дотримання нормативних вимог по всій Європі."
  - "Наші акредитації GAFTA та FOSFA підтверджують високий рівень інспекційних послуг і довіру партнерів."
- Tombol: "БІЛЬШЕ ПРО НАС".

### 7.5 "ПОСЛУГИ Meridian Studio West"
- Sub-teks, verbatim: "Інспекції, контроль якості та сертифікація для гарантії прозорості вашої торгівлі."
- Kartu layanan (8), verbatim:
  1. "Навантаження та розвантаження суден" — sub-item: "Суднові та палубні роботи", "Трюмні інспекції", "Контроль чистоти трюмів"
  2. "Навантаження та розвантаження вагонів і автомобілів"
  3. "Зберігання" — sub-item: "Складські інспекції", "Відбір зразків"
  4. "Перевірки та інспекції якості" — sub-item: "Візуальний огляд, аналіз, сертифікація"
  5. "Лабораторний аналіз"
  6. "Контроль процесу фумігації"
  7. "Незалежна сертифікація"
  8. "Аудит та оцінка складів"
- Tautan: "Всі послуги".

### 7.6 "ЧОМУ ОБИРАЮТЬ Meridian Studio West"
- Teks, verbatim:
  - "Надійність, точність та відповідність міжнародним стандартам."
  - "Ми не просто проводимо інспекції — ми допомагаємо вам уникнути ризиків та захистити ваші інтереси."
- Item (8), verbatim: "Гнучкість та індивідуальний підхід"; "Зручний та прозорий процес співпраці"; "Міжнародна присутність"; "Широка географія послуг" ("Ми маємо досвід роботи у всьому ланцюгу поставок, зокрема в Україні, Польщі, Латвії, Туреччині та в інших країнах"); "Гарантія конфіденційності"; "Працюємо 24/7"; "Досвідчені фахівці"; "Індивідуальний підхід".
- Tombol: "ЗВ'ЯЗАТИСЯ З НАМИ".

### 7.7 "НАША МЕРЕЖА"
- Teks, verbatim: "Наша мережа охоплює ключові транспортні вузли Європи, забезпечуючи ефективний контроль на кожному етапі."
- Peta Eropa dengan nama-nama pelabuhan, termasuk "ЧОРНОМОРСЬК" [nama pelabuhan lain terpotong dalam tampilan].
- Daftar lokasi berulang, verbatim: "Ukraine"; "Польща"; "Румунія"; "Латвія"; "Туреччина"; "Німеччина"; "Болгарія".

### 7.8 "НАШІ КЛІЄНТИ"
- Teks, verbatim: "Ми співпрацюємо з найбільшими операторами аграрного сектору, забезпечуючи незалежний контроль якості та прозорість торгівлі."
- Logo-logo klien; nama "COFCO" terlihat di satu tile logo.

### 7.9 "ЗАМОВИТИ ДЗВІНОК" (form)
- Teks, verbatim: "Залиште свої контактні дані, і ми зв’яжемося з вами протягом робочого дня, щоб відповісти на всі ваші запитання."
- Field form yang ditampilkan (tidak diisi): "ПІБ" dan "ВАШ НОМЕР", tombol "ЗАМОВИТИ ДЗВІНОК".
- Area form kedua di bawahnya menampilkan field berlabel di page text "Name" dan "Email" — label persis yang terlihat di layar adalah "ПІБ" dan "ВАШ НОМЕР".
- Form di build hanya tampilan (inert, tidak mengirim apa pun).

### 7.10 Footer (biru gelap pekat)
- Teks, verbatim: "BSSGROUP"; menu "Головна", "Про нас", "Послуги", "Кар'єра", "Мережа", "Контакти"; "КОНТАКТИ": "hello@meridianstudiowest.example", "hello@meridianstudiowest.example", "+38 (073) 004-04-55", "+371 25-446-902"; "СОЦ.МЕРЕЖИ"; "Умови та положення"; "Політика конфіденційності"; "Угору"; "© 2025, Meridian Studio West"; "Веб-сайт створений Worth".

### 7.11 Halaman kedua — About (https://meridianstudiowest.example)
- Hero (foto silo/ladang yang sama): "Про нас" / "Надаємо комплексні інспекційні рішення в агросфері."
- "ПРО КОМПАНІЮ" / "Ми гарантуємо якість, надійність і відповідність міжнародним стандартам." — paragraf menyebut ADM, Viterra, CHS, LDC, Syngenta, УкрАгроХолдинг, Агросем dan Ерідон, dan menyatakan bahwa pada 2024 perusahaan membuka kantor perwakilan di Latvia.
- "ЕТАПИ РОЗВИТКУ Meridian Studio West" — timeline tahun "2018, 2019, 2020, 2021, 2023, 2024, 2025, 2026" dan "Створення компанії" / "У 2018 році було створено компанію Meridian Studio West з головним офісом в місті Одеса, Україна."
- "НАШІ ПАРТНЕРИ" / "Ми співпрацюємо з найбільш провідними та глобальними операторами аграрної галузі." / "СТАНЬТЕ НАШИМ ПАРТНЕРОМ".
- "ПЕРЕВАГИ" — tujuh item manfaat, verbatim: "Оперативна комунікація", "Професійні консультації клієнтів", "Команда кваліфікованих фахівців в Україні та Європі", "Гарантована конфіденційність", "Захист електронних документів", "Доступність до інформації 24/7", "Швидке реагування" (ketujuh item muncul dua kali di page text).
- "АКРЕДИТАЦІЇ" — GAFTA, FOSFA dan keanggotaan Ukrainian Grain Association ("Української зернової асоціації").

## 8. KOMPONEN & INTERAKSI

- Header: bar putih, logo + menu + ikon sosial + tombol bahasa "UA". Tidak ada perubahan hover yang teramati pada tautan nav "Про нас" (di-hover 2×) maupun tombol hero "ЗАМОВИТИ ДЗВІНОК" (di-hover 2×) — keduanya statis.
- Hero: headline terpecah huruf-per-huruf di page text, fade/slide masuk setelah load pertama; foto hero besar masih loading saat headline muncul.
- Statistik: count-up dari "0+" saat di-scroll ke viewport (tiga nilai akhir teramati: 250+, 15M+, 1000+; nilai keempat tidak terlihat).
- Section-section: fade/slide masuk saat memasuki viewport pada scroll ke bawah; scroll kembali ke atas tidak memutar ulang animasi secara terlihat.
- Form "ЗАМОВИТИ ДЗВІНОК": field "ПІБ" dan "ВАШ НОМЕР" + tombol; inert (tidak diisi, tidak dikirim).
- Tidak ada marquee, carousel, counter selain statistik, atau gerakan looping yang teramati.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Headline hero, sub-teks dan tombol fade/slide masuk; headline terpecah huruf-per-huruf | Page load / hero, atas homepage | Terverifikasi | tidak tercatat |
| 2 | Foto hero muncul / fade in di belakang headline | Page load / hero | BELUM TERAMATI | tidak tercatat |
| 3 | Statistik count-up dari 0+ ke 250+, 15M+, 1000+ (nilai keempat tidak terlihat) | Scroll ke dalam viewport / strip statistik | Terverifikasi | tidak tercatat |
| 4 | Heading dan kartu section fade/slide masuk | Scroll ke dalam viewport / "ПРО НАС", layanan, "ЧОМУ ОБИРАЮТЬ", jaringan, klien | Terverifikasi | tidak tercatat |
| 5 | Perubahan hover tautan navigasi | Hover / navigasi atas "Про нас" (di-hover 2×) | BELUM TERAMATI | tidak tercatat |
| 6 | Perubahan hover tombol call | Hover / hero "ЗАМОВИТИ ДЗВІНОК" (di-hover 2×) | BELUM TERAMATI | tidak tercatat |
| 7 | Marquee, carousel atau gerakan looping | Di mana pun di homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

- Load → hero (kosong biru gelap ~5 detik, lalu headline fade/slide masuk) → statistik (count-up saat scroll) → "ПРО НАС" → layanan → "ЧОМУ ОБИРАЮТЬ" → jaringan → klien → form "ЗАМОВИТИ ДЗВІНОК" → footer.
- Reload: headline dan tombol hero langsung terlihat; statistik terbaca "0+" sebelum count-up berjalan.
- Halaman kedua: About (tautan "Про нас" di navigasi) — hero foto yang sama, "ПРО КОМПАНІЮ", timeline 2018–2026, "НАШІ ПАРТНЕРИ", "ПЕРЕВАГИ", "АКРЕДИТАЦІЇ".
- Semua tombol di build inert kecuali count-up statistik (JS sungguhan) dan fade/slide section saat scroll.

## 10. RESPONSIF

- Hanya diamati pada satu ukuran desktop (viewport browser observasi); perilaku responsif di ukuran lain tidak terverifikasi — tulis "not verified" untuk ukuran lain.

## 11. YANG TIDAK ADA

- Tidak ada loading screen berteks.
- Tidak ada cookie banner.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada marquee, carousel, atau gerakan looping.
- Tidak ada perubahan hover yang teramati pada nav maupun tombol call.
- Tidak ada nilai akhir statistik keempat (hanya "0+" yang teramati di page text).

## 12. YANG BELUM PASTI

- Nilai akhir statistik keempat (label "НАШИХ СПІВРОБІТНИКІВ") — hanya "0+" yang teramati sebelum count-up; angka akhirnya tidak terlihat dan tidak dikarang; di build ditampilkan "0+".
- Nama-nama pelabuhan lain di peta "НАША МЕРЕЖА" selain "ЧОРНОМОРСЬК" — terpotong dalam tampilan, tidak dilengkapi.
- Overlay putih kecil berbentuk persegi yang sempat menutupi bagian tengah navigasi atas di satu screenshot footer — teksnya tidak terbaca dan tidak teridentifikasi lebih lanjut; tidak direplika di build.
- Label persis field form kedua ("Name" dan "Email" di page text vs "ПІБ" dan "ВАШ НОМЕР" yang terlihat di layar) — dicatat apa adanya di kedua sisi; di build dipakai label yang terlihat di layar ("ПІБ", "ВАШ НОМЕР").
- Judul tab browser homepage tidak tercatat di laporan.
- Durasi semua animasi: "tidak tercatat" (tidak ada yang terukur).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Nilai-nilai di bawah ini terukur dari inspeksi terminal (curl homepage + download CSS + bedah CSS/HTML) pada 27 November 2026. Hanya dipakai untuk mengisi kolom Durasi/Easing §8A bila terikat jelas ke baris tersebut; yang tidak terikat tetap "tidak tercatat". Nama font dan kode hex di section ini SAH sebagai data terukur — jangan pernah dipakai di build.

Sumber: https://meridianstudiowest.example — dicek terminal 27 November 2026, homepage 1.174.258 byte, CSS 0 file eksternal, total 298.091 karakter (CSS inline di homepage).

- CSS: situs Framer — tidak ada satu pun href .css di homepage. CSS ada di 5 blok &lt;style&gt; inline di homepage (298.091 karakter). Tidak ada file CSS eksternal yang bisa di-download.
- Font: "Object Sans Regular" (109×), "Object Sans Bold" (17×), "Inter" (44×), "Fragment Mono" (3×). File woff2 di Framer CDN (framerusercontent.com) + fonts.gstatic.com (Fragment Mono).
- Warna token (definisi --token- di CSS inline): #0b2d40 (navy gelap), #111418, #fff, #ebf4f6 (biru-abu pucat), #c9a461 (emas), #81c3d7 (biru muda).
- Elemen utama / inline style: H1 &lt;h1 class="framer-text framer-styles-preset-16xt822"&gt; warna token putih (#fff). Tidak ada inline style="...transition..." pada elemen utama. Tidak ada class max-w- / grid-cols- (Framer, bukan Tailwind).
- Durasi & easing: satu-satunya transisi di CSS inline adalah warna tautan `color .4s cubic-bezier(.44,0,.56,1)` (preset tautan Framer), `color .15s` (tombol clear input form), dan `var(--framer-input-focused-transition)` pada input form (nilainya tidak terurai di CSS). Tidak ada @keyframes, tidak ada animation shorthand. Durasi lain yang muncul di HTML mentah (6s, 15s, dsb.) adalah artefak pencocokan di dalam nilai non-durasi (mis. font-weight 900, ukuran px) — bukan durasi animasi.
- Layout & mobile: breakpoint @media 768 / 1024 / 1440 / 1920 / 2560px. Font-size tersering 16px (24×), lalu 14px, 20px. Border-radius: inherit, 24px, 18px, 6px. Mobile: breakpoint 768px ada; tidak ada class HP/tablet/desktop terpisah di HTML mentah.
- Yang BELUM TERAMATI: durasi fade/slide hero (§8A baris 1–2), count-up statistik (baris 3), dan fade/slide section (baris 4) — animasi Framer digerakkan JS (framer-motion), tidak ada durasinya di CSS. Hover nav/tombol (baris 5–6) tetap BELUM TERAMATI.
