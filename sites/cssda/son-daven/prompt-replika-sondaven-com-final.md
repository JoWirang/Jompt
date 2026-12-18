# Prompt Final Replika 1:1 — Bridgeport Pay

- **URL:** https://bridgeportpay.example (redirect ke https://bridgeportpay.example)
- **JENIS SITUS:** Hotel desain / resort investasi (company profile + blog, bahasa Ukraina)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-18-cssda (laporan-inspeksi-batch-18.md) + replika-sondaven-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Bridgeport Pay (https://bridgeportpay.example (redirect ke https://bridgeportpay.example)) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA cookie banner/popup/age gate — jangan tambah.
5. JANGAN TAMBAH HARGA ATAU TEKS. SEMUA teks Ukraina disalin persis — jangan diterjemahkan, jangan diperbaiki. KONTRADIKSI: potensi kapitalisasi homepage "25%" vs artikel "ДО 30%" — catat kedua sisi, jangan selesaikan. Email footer tersamarkan "[EMAIL PROTECTED]" — JANGAN dikarang alamatnya.
6. JANGAN UBAH MODEL INTERAKSI. Preloader domba pixel saat load (layar kosong abu-abu gelap dulu); gambar hero perlahan terungkap/membesar saat scroll; "Bridgeport Pay" pixel raksasa scroll-driven.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + artikel blog. Jangan jadikan satu halaman.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Bridgeport Pay

- **URL:** https://bridgeportpay.example (redirect ke https://bridgeportpay.example)
- **JENIS SITUS:** Hotel desain / resort investasi (company profile + blog, bahasa Ukraina)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-18-cssda (laporan-inspeksi-batch-18.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Bridgeport Pay
- URL: https://bridgeportpay.example → redirect ke https://bridgeportpay.example
- Judul tab: "Bridgeport Pay — Курортний дизайн-готель у Яремче"
- Jenis situs: Hotel desain / resort investasi (company profile + blog, bahasa Ukraina)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://bridgeportpay.example)
- Halaman kedua: artikel blog (https://bridgeportpay.example)
- Halaman lain (menu "МЕНЮ" — isinya tidak dibuka saat observasi; artikel blog lain; halaman apartemen individual) TIDAK dibuka — isinya BELUM TERAMATI.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar tan / beige hangat, teks hitam.
- Tipografi display pixel emas untuk "Bridgeport Pay".
- Headline artikel: serif hitam besar.
- Label kecil bergaya pixel.
- Fotografi pegunungan / sunset warna oranye-pink hangat dan hijau gelap.
- Tombol pill hitam "ДІЗНАТИСЯ БІЛЬШЕ".

## 4. TIPOGRAFI

(described, no font names published)

- Display: pixel emas besar untuk "Bridgeport Pay".
- Headline artikel: serif hitam besar.
- Label: tipografi gaya pixel kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header sticky: kiri ikon hamburger + "МЕНЮ" dan "АЕРОТУР"; tengah wordmark pixel "Bridgeport Pay"; kanan toggle bahasa "EN" + tombol pill hitam "ДІЗНАТИСЯ БІЛЬШЕ". Header tetap terlihat saat scroll. Header yang sama muncul di halaman artikel, plus tombol "НАЗАД" dengan panah kiri.
- Hero: kedua load dimulai layar kosong abu-abu gelap / preloader, lalu "Bridgeport Pay" emas pixel besar + domba pixel-art; hero foto/render lebar hotel saat sunset di pegunungan (langit oranye-pink hangat, siluet gunung gelap, bangunan hotel menyala); badge + headline serif kapital besar.
- Seksi berurutan: intro / tentang → strip statistik → "ЧОМУ Bridgeport Pay" → "АПАРТАМЕНТИ" → "ЛОКАЦІЯ" → "ІНФРАСТРУКТУРА" → kutipan FORBES UKRAINE → "ПЕРЕВАГИ" → "ПАРТНЕРИ" → "ІСТОРІЇ" → form "ЗАЛИШИТИ ЗАЯВКУ" → footer.
- Halaman artikel: header yang sama + "НАЗАД" → headline serif hitam raksasa → sub-headline → isi 4 seksi → "НАСТУПНА СТАТТЯ" → footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://bridgeportpay.example)
1. Preloader / layar kosong abu-abu gelap, lalu "Bridgeport Pay" emas pixel besar + domba pixel-art
2. Header sticky (hamburger + "МЕНЮ" + "АЕРОТУР" | wordmark pixel "Bridgeport Pay" | "EN" + "ДІЗНАТИСЯ БІЛЬШЕ")
3. Hero (foto hotel sunset pegunungan + badge "ПРЕМІАЛЬНИЙ ДИЗАЙН-ГОТЕЛЬ У ЯРЕМЧЕ" + headline serif kapital besar)
4. Intro / tentang ("ВІТАЄМО В Bridgeport Pay…" + tombol "ДІЗНАТИСЯ БІЛЬШЕ")
5. Strip statistik ("8-10%", "25%", "30%", "2029")
6. "ЧОМУ Bridgeport Pay" (4 item + teks)
7. "АПАРТАМЕНТИ" (angka + tombol)
8. "ЛОКАЦІЯ" ("У САМОМУ СЕРЦІ ЯРЕМЧЕ" + waktu jalan)
9. "ІНФРАСТРУКТУРА" — "НА ТЕРИТОРІЇ ГОТЕЛЮ" (10 item)
10. Kutipan FORBES UKRAINE
11. "ПЕРЕВАГИ" (3 item + teks)
12. "ПАРТНЕРИ" (6 nama)
13. "ІСТОРІЇ" (3 artikel + "ДИВИТИСЯ ВСІ")
14. Form "ЗАЛИШИТИ ЗАЯВКУ" (tidak diisi)
15. Footer ("ЛОКАЦІЯ…" + "ВІДДІЛИ ПРОДАЖІВ" + telepon + "© 2026 Bridgeport Pay. ВСІ ПРАВА ЗАХИЩЕНІ")

### Halaman kedua — artikel blog (https://bridgeportpay.example)
1. Header yang sama + tombol "НАЗАД" dengan panah kiri
2. Tanggal "17/8/2026"
3. Headline serif hitam raksasa "ЯРЕМЧЕ НЕ БУКОВЕЛЬ. КУДИ ІНВЕСТУВАТИ В КАРПАТАХ У 2026 РОЦІ"
4. Sub-headline "БУКОВЕЛЬ ЧИ ЯРЕМЧЕ: ДЕ СЬОГОДНІ БІЛЬШЕ МОЖЛИВОСТЕЙ ДЛЯ ІНВЕСТОРА В ТУРИСТИЧНУ НЕРУХОМІСТЬ КАРПАТ?"
5. Isi: intro → "ЯК ПРАЦЮЄ РИНОК НЕРУХОМОСТІ В КАРПАТАХ" → "БУКОВЕЛЬ І ЯРЕМЧЕ: ДВІ СТАДІЇ ОДНОГО РИНКУ" → "ЯКИЙ ВИГЛЯД ЦЕ МАЄ НА ПРАКТИЦІ" → jarak jalan → akhir artikel
6. "НАСТУПНА СТАТТЯ — ТУРИСТИЧНИЙ ТА ІНВЕСТИЦІЙНИЙ ПОТЕНЦІАЛ ЯРЕМЧЕ / ЧОМУ САМЕ ТУТ ФОРМУЄТЬСЯ НОВИЙ ЦЕНТР ПРИБУТКОВОЇ НЕРУХОМОСТІ? — ЧИТАТИ ДАЛІ"
7. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Preloader + header (homepage)
- Kedua load dimulai dengan layar kosong abu-abu gelap / preloader, lalu "Bridgeport Pay" emas pixel besar dan domba pixel-art.
- CATATAN: kedua load homepage pertama menampilkan layar kosong abu-abu gelap solid (0 gambar HTML ter-decode saat itu) — hero baru muncul setelah scroll / menunggu.
- Header sticky, tetap terlihat saat scroll.
- Kiri, verbatim: ikon hamburger + "МЕНЮ" (MENU) dan "АЕРОТУР" (AEROTOUR).
- Tengah, verbatim: wordmark pixel "Bridgeport Pay".
- Kanan, verbatim: toggle bahasa "EN" dan tombol pill hitam "ДІЗНАТИСЯ БІЛЬШЕ" ("Learn more").
- Tidak ada ikon search / cart / akun.
- Header yang sama muncul di halaman artikel, plus tombol "НАЗАД" (Back) dengan panah kiri.

### 7.2 Hero (homepage)
- Hero adalah render / foto lebar hotel saat sunset di pegunungan (langit oranye-pink hangat, siluet gunung gelap, bangunan hotel menyala).
- Badge, verbatim: "ПРЕМІАЛЬНИЙ ДИЗАЙН-ГОТЕЛЬ У ЯРЕМЧЕ".
- Headline huruf serif kapital besar, verbatim: "ПРЕМІАЛЬНИЙ ДИЗАЙН-ГОТЕЛЬ, КУРОРТНИЙ КОМПЛЕКС У ЯРЕМЧЕ" — CATATAN: headline hero persis seperti diekstrak terpecah oleh font pixel; screenshot yang terlihat menunjukkan "Bridgeport Pay" pixel raksasa sebagai elemen hero dominan.
- "Bridgeport Pay" pixel emas raksasa adalah elemen hero dominan di screenshot.

### 7.3 Intro / tentang (homepage)
- Teks, verbatim:
  - "ВІТАЄМО В Bridgeport Pay — МІСЦЕ, ДЕ ВІДПОЧИНОК СТАЄ ІНВЕСТИЦІЄЮ"
  - "ЯРЕМЧЕ — ЦЕ НЕ ПРОСТО КАРПАТИ. ЦЕ МІСЦЕ, ДЕ ЧАС СПОВІЛЬНЮЄТЬСЯ, А ПОВІТРЯ СТАЄ ЧИСТІШИМ."
  - "Bridgeport Pay — ЦЕ ПРОСТІР ДЛЯ ТИХ, ХТО ЦІНУЄ ЯКІСТЬ, КОМФОРТ І НОВІ МОЖЛИВОСТІ."
  - "ВИ КУПУЄТЕ АПАРТАМЕНТИ — І ВОНИ ПРАЦЮЮТЬ НА ВАС: ПРИНОСЯТЬ ДОХІД, ЗБЕРІГАЮТЬ ВАРТІСТЬ І ДАРУЮТЬ МОЖЛИВІСТЬ ВІДПОЧИВАТИ У ВЛАСНОМУ ГОТЕЛІ."
  - "ІНВЕСТУЙТЕ У НЕРУХОМІСТЬ, ЯКА ПРАЦЮЄ НА ВАС І НА ВАШЕ МАЙБУТНЄ."
- Tombol, verbatim: "ДІЗНАТИСЯ БІЛЬШЕ".

### 7.4 Strip statistik (homepage)
- Angka besar + label, verbatim:
  - "8-10%" / "ПРОГНОЗОВАНА РІЧНА ДОХІДНІСТЬ" (perkiraan imbal hasil tahunan)
  - "25%" / "ПОТЕНЦІАЛ КАПІТАЛІЗАЦІЇ АКТИВУ" (potensi kapitalisasi aset)
  - "30%" / "ПЕРШИЙ ВНЕСОК" (pembayaran pertama / uang muka)
  - "2029" / "РІК ЗАВЕРШЕННЯ БУДІВНИЦТВА" (tahun penyelesaian konstruksi)
- KONTRADIKSI — catat kedua sisi, jangan selesaikan: statistik homepage menyebut potensi kapitalisasi "25%", sedangkan artikel blog menyebut potensi kapitalisasi "ДО 30%" (sampai 30%). Kedua angka dicatat apa adanya di tempatnya masing-masing.

### 7.5 "ЧОМУ Bridgeport Pay" (homepage)
- Judul, verbatim: "ЧОМУ Bridgeport Pay" ("Why Bridgeport Pay").
- Empat item, verbatim: "УНІКАЛЬНИЙ ДИЗАЙН ТА АРХІТЕКТУРА", "ІНВЕСТИЦІЇ З ДОХОДОМ", "ПРЕМІАЛЬНИЙ СЕРВІС", "ВИГІДНА ЛОКАЦІЯ".
- Teks, verbatim: "Bridgeport Pay — ЦЕ НЕ ПРОСТО ГОТЕЛЬ. ЦЕ МІСЦЕ, ДЕ КОЖНА ДЕТАЛЬ ПРОДУМАНА ДЛЯ ВАШОГО КОМФОРТУ ТА ВІДПОЧИНКУ. ІНФРАСТРУКТУРА, ЯКА ПРАЦЮЄ НА ВАС ЦІЛИЙ РІК, І ДИЗАЙН, ЯКИЙ НАДИХАЄ."

### 7.6 "АПАРТАМЕНТИ" (homepage)
- Judul, verbatim: "АПАРТАМЕНТИ" ("Apartments").
- Angka + label, verbatim:
  - "304" / "АПАРТАМЕНТИ"
  - "37-106 М²" / "ПЛОЩА"
  - "2" / "СЕКЦІЇ"
  - "5" / "ПОВЕРХІВ"
  - "6" / "ТИПІВ АПАРТАМЕНТІВ"
  - "КІЛЬКІСТЬ АПАРТАМЕНТІВ"
  - "1 КВ 2029" / "ЗАВЕРШЕННЯ БУДІВНИЦТВА"
- Tombol, verbatim: "ДІЗНАТИСЯ БІЛЬШЕ", "ОБРАТИ АПАРТАМЕНТ".

### 7.7 "ЛОКАЦІЯ" (homepage)
- Judul, verbatim: "ЛОКАЦІЯ" ("Location").
- Teks, verbatim: "У САМОМУ СЕРЦІ ЯРЕМЧЕ" — "УНІКАЛЬНЕ РОЗТАШУВАННЯ У ЦЕНТРІ ЯРЕМЧЕ: ПОРУЧ ВОДОСПАД ПРОБІЙ, ПАРК ЛЕГЕНД «ҐЕДЗЬО», РЕСТОРАН «ГУЦУЛЬЩИНА» ТА СТЕЖКА ДОВБУША."
- Waktu jalan, verbatim:
  - "ВОДОСПАД ПРОБІЙ 6 ХВИЛИН"
  - "ПАРК ЛЕГЕНД «ҐЕДЗЬО» 5 ХВИЛИН"
  - "РЕСТОРАН «ГУЦУЛЬЩИНА» 7 ХВИЛИН"
  - "СТЕЖКА ДОВБУША 15 ХВИЛИН"

### 7.8 "ІНФРАСТРУКТУРА" (homepage)
- Judul, verbatim: "ІНФРАСТРУКТУРА" ("Infrastructure") — heading "НА ТЕРИТОРІЇ ГОТЕЛЮ".
- Sepuluh item, verbatim: "WELLNESS & SPA", "КРИТИЙ БАСЕЙН", "ПАНОРАМНИЙ ІНФІНІТІ-БАСЕЙН", "РЕСТОРАНИ ТА БАРИ", "КАВ'ЯРНЯ-КОНДИТЕРСЬКА", "FITNESS ТА YOGA", "BUSINESS & COWORKING HUB", "КОНФЕРЕНЦ-ЗАЛ", "ART SPACE", "ДИТЯЧІ ПРОСТОРИ".

### 7.9 Kutipan FORBES UKRAINE (homepage)
- Kutipan, verbatim: "«ТУРИСТИЧНА ГАЛУЗЬ УКРАЇНИ ДЕМОНСТРУЄ СТАБІЛЬНЕ ЗРОСТАННЯ, НЕЗВАЖАЮЧИ НА ВИКЛИКИ. ЯРЕМЧЕ — ОДИН З НАЙПЕРСПЕКТИВНІШИХ НАПРЯМКІВ.»" — "FORBES UKRAINE".

### 7.10 "ПЕРЕВАГИ" (homepage)
- Judul, verbatim: "ПЕРЕВАГИ" ("Advantages").
- Tiga item + teks, verbatim:
  - "ЕКОЛОГІЧНІ МАТЕРІАЛИ" — "ГОТЕЛЬ БУДУЄТЬСЯ З ВИКОРИСТАННЯМ ЕКОЛОГІЧНИХ МАТЕРІАЛІВ, ЩО ГАРАНТУЮТЬ БЕЗПЕКУ ТА КОМФОРТ ДЛЯ ГОСТЕЙ."
  - "ПРОФЕСІЙНЕ УПРАВЛІННЯ" — "УПРАВЛІННЯ ГОТЕЛЕМ ЗДІЙСНЮЄТЬСЯ ПРОФЕСІЙНОЮ КЕРУЮЧОЮ КОМПАНІЄЮ, ЩО ЗАБЕЗПЕЧУЄ СТАБІЛЬНИЙ ДОХІД ВЛАСНИКАМ АПАРТАМЕНТІВ."
  - "ВИСОКА ЯКІСТЬ БУДІВНИЦТВА" — "ВИСОКА ЯКІСТЬ БУДІВНИЦТВА ТА ОЗДОБЛЕННЯ ЗАБЕЗПЕЧУЄ ДОВГОВІЧНІСТЬ І ЗБЕРЕЖЕННЯ ВАРТОСТІ НЕРУХОМОСТІ."

### 7.11 "ПАРТНЕРИ" (homepage)
- Judul, verbatim: "ПАРТНЕРИ" ("Partners").
- Nama, verbatim: BLAGO, AEROTOUR, "ARCHIK", "LOTTA", "KARPAT", "SANDERS" (logo / nama seperti diekstrak).

### 7.12 "ІСТОРІЇ" (homepage)
- Judul, verbatim: "ІСТОРІЇ" ("Stories" / blog).
- Tiga artikel, verbatim:
  - "ЯРЕМЧЕ НЕ БУКОВЕЛЬ. КУДИ ІНВЕСТУВАТИ В КАРПАТАХ У 2026 РОЦІ"
  - "ТУРИСТИЧНИЙ ТА ІНВЕСТИЦІЙНИЙ ПОТЕНЦІАЛ ЯРЕМЧЕ"
  - "ЧОМУ САМЕ ТУТ ФОРМУЄТЬСЯ НОВИЙ ЦЕНТР ПРИБУТКОВОЇ НЕРУХОМОСТІ?"
- Masing-masing dengan "ЧИТАТИ ДАЛІ" ("Read more").
- Link, verbatim: "ДИВИТИСЯ ВСІ" ("View all").

### 7.13 Form "ЗАЛИШИТИ ЗАЯВКУ" (homepage)
- Form TIDAK diisi saat observasi.
- Heading, verbatim: "ЗАЛИШИТИ ЗАЯВКУ" ("Leave a request").
- Sub-teks, verbatim: "ЗАЛИШТЕ ЗАЯВКУ ТА ОТРИМАЙТЕ ПЕРСОНАЛЬНИЙ РОЗРАХУНОК ІНВЕСТИЦІЇ У Bridgeport Pay" ("Leave a request and get a personal investment calculation").
- Field, verbatim: "ІМ'Я" (Name), "ТЕЛЕФОН" (Phone), "E-MAIL".
- Tombol, verbatim: "ЗАЛИШИТИ ЗАЯВКУ".
- Link, verbatim: "ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ" (Privacy policy).

### 7.14 Footer (homepage)
- Teks, verbatim: "ЛОКАЦІЯ — ВУЛ. І.ПЕТРАША, 6/3, ЯРЕМЧЕ, ІВАНО-ФРАНКІВСЬКА ОБЛАСТЬ".
- "ВІДДІЛИ ПРОДАЖІВ" (Sales departments), verbatim:
  - "ІВАНО-ФРАНКІВСЬК — ВУЛ. КОНОВАЛЬЦЯ, 37"
  - "ЯРЕМЧЕ — ВУЛ. СВОБОДИ, 260"
  - "ВУЛ. І. ПЕТРАША, 6/3"
- Telepon, verbatim: "+380 63 510 1101" (tampil dua kali).
- Email tampil tersamarkan sebagai "[EMAIL PROTECTED]" di ekstraksi (alamatnya sendiri tidak terbaca) — JANGAN dikarang alamat emailnya.
- Teks, verbatim: "© 2026 Bridgeport Pay. ВСІ ПРАВА ЗАХИЩЕНІ" dan "ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ".

### 7.15 Halaman kedua — artikel blog
- URL: https://bridgeportpay.example
- Judul tab, verbatim: "Яремче не Буковель. Куди інвестувати в Карпатах у 2026 році — Iнвестиційний проєкт Bridgeport Pay".
- Tanggal, verbatim: "17/8/2026".
- Headline huruf serif hitam raksasa, verbatim: "ЯРЕМЧЕ НЕ БУКОВЕЛЬ. КУДИ ІНВЕСТУВАТИ В КАРПАТАХ У 2026 РОЦІ".
- Sub-headline, verbatim: "БУКОВЕЛЬ ЧИ ЯРЕМЧЕ: ДЕ СЬОГОДНІ БІЛЬШЕ МОЖЛИВОСТЕЙ ДЛЯ ІНВЕСТОРА В ТУРИСТИЧНУ НЕРУХОМІСТЬ КАРПАТ?"
- Isi intro, verbatim (lengkap seperti diekstrak): "БУКОВЕЛЬ ЗА ОСТАННІ РОКИ СТАВ ГОЛОВНИМ ГІРСЬКОЛИЖНИМ КУРОРТОМ КРАЇНИ — З ВИСОКИМ ТУРИСТИЧНИМ ПОТОКОМ, РОЗВИНЕНОЮ ІНФРАСТРУКТУРОЮ ТА ВІДПОВІДНОЮ ВАРТІСТЮ НЕРУХОМОСТІ. ТОМУ ДЛЯ ІНВЕСТОРА, ЯКИЙ СЬОГОДНІ РОЗГЛЯДАЄ КАРПАТИ, ВАЖЛИВЕ ВЖЕ НЕ ЛИШЕ ПИТАННЯ ПОПИТУ. ВАЖЛИВО РОЗУМІТИ, НА ЯКІЙ СТАДІЇ РОЗВИТКУ ПЕРЕБУВАЄ КОНКРЕТНА ЛОКАЦІЯ І ЯКИЙ ПОТЕНЦІАЛ ВОНА ЩЕ МАЄ. БУКОВЕЛЬ І ЯРЕМЧЕ — ДВА ТУРИСТИЧНІ ЦЕНТРИ ОДНОГО РЕГІОНУ, АЛЕ НА РІЗНИХ ЕТАПАХ РОЗВИТКУ. І ЦЕ БЕЗПОСЕРЕДНЬО ВПЛИВАЄ ЯК НА ВАРТІСТЬ ВХОДУ, ТАК І НА ПЕРСПЕКТИВУ ІНВЕСТИЦІЇ. МАТЕРІАЛ УПЕРШЕ ОПУБЛІКОВАНИЙ У МЕДІА VECTOR. ДЛЯ ПУБЛІКАЦІЇ НА САЙТІ Bridgeport Pay ДАНІ ПРО ПРОЄКТ АКТУАЛІЗОВАНО. ЧИТАТИ ОРИГІНАЛЬНИЙ МАТЕРІАЛ У VECTOR"
- Seksi "ЯК ПРАЦЮЄ РИНОК НЕРУХОМОСТІ В КАРПАТАХ", verbatim (lengkap seperti diekstrak, termasuk "…" di tengah): "ДОХІДНІСТЬ ГОТЕЛЬНОЇ НЕРУХОМОСТІ ЗАЛЕЖИТЬ НЕ ПРОСТО ВІД КІЛЬКОСТІ ТУРИСТІВ. КЛЮЧОВЕ ЗНАЧЕННЯ МАЮТЬ ДВА ПОКАЗНИКИ — ЗАВАНТАЖЕНІСТЬ І СЕРЕДНЯ ВАРТІСТЬ НОЧІ. НА СФОРМОВАНИХ КУРОРТАХ ЦЕ ОСОБЛИВО ПОМІТНО. СЕРЕДНЬОРІЧНЕ ЗАВАНТАЖЕННЯ БУКОВЕЛЯ У 2024 РОЦІ СТАНОВИЛО 56%, А В ПІКОВІ ПЕРІОДИ СЯГАЛО 85–95%. … ЗА ПІДСУМКАМИ 2025 РОКУ ІВАНО-ФРАНКІВЩИНА ЗІБРАЛА 46,2 МЛН ГРН ТУРИСТИЧНОГО ЗБОРУ — НА 40% БІЛЬШЕ, НІЖ РОКОМ РАНІШЕ. ЯРЕМЧАНСЬКА ГРОМАДА ОТРИМАЛА ПОНАД 5 МЛН ГРН ТУРИСТИЧНОГО ЗБОРУ — ДРУГИЙ РЕЗУЛЬТАТ В ОБЛАСТІ ПІСЛЯ ПОЛЯНИЦЬКОЇ ГРОМАДИ, ДЕ РОЗТАШОВАНИЙ БУКОВЕЛЬ."
- Seksi "БУКОВЕЛЬ І ЯРЕМЧЕ: ДВІ СТАДІЇ ОДНОГО РИНКУ", verbatim (lengkap seperti diekstrak, termasuk "…" di tengah): "ВАРТІСТЬ КВАДРАТНОГО МЕТРА В НОВИХ ГОТЕЛЬНИХ ПРОЄКТАХ ТУТ СТАНОВИТЬ БЛИЗЬКО $4800–6500 ЗАЛЕЖНО ВІД ЛОКАЦІЇ, КЛАСУ ТА СТАДІЇ ГОТОВНОСТІ ОБ'ЄКТА. … ЛИШЕ ЗА 2,5 МІСЯЦІ ЛІТА 2025 РОКУ ЗАЛІЗНИЦЕЮ ДО ЯРЕМЧЕ ПРИБУЛИ ПОНАД 54 000 ПАСАЖИРІВ."
- Seksi "ЯКИЙ ВИГЛЯД ЦЕ МАЄ НА ПРАКТИЦІ", verbatim (lengkap seperti diekstrak, termasuk "…" di tengah): "Bridgeport Pay — ПРЕМІАЛЬНИЙ ДИЗАЙН-ГОТЕЛЬ У ЦЕНТРІ ЯРЕМЧЕ ВІД ДЕВЕЛОПЕРА BLAGO. ЦЕ ЗАБУДОВНИК ІЗ 20-РІЧНИМ ДОСВІДОМ, ЯКИЙ ЗАЙМАЄ ДРУГЕ МІСЦЕ В РЕЙТИНГУ FORBES UKRAINE СЕРЕД ДЕВЕЛОПЕРІВ І МАЄ СІМ НАГОРОД INTERNATIONAL PROPERTY AWARDS У ЛОНДОНІ. ІНВЕСТИЦІЙНА МОДЕЛЬ ПОБУДОВАНА ТАК, ЩО ВИ КУПУЄТЕ АПАРТАМЕНТ І СТАЄТЕ СПІВВЛАСНИКОМ ГОТЕЛЬНОГО БІЗНЕСУ. … У Bridgeport Pay ПЕРЕДБАЧЕНО 304 АПАРТАМЕНТИ РІЗНИХ ТИПІВ ПЛОЩЕЮ ВІД 37 ДО 106 М². ЗАВЕРШЕННЯ БУДІВНИЦТВА ДВОХ СЕКЦІЙ ЗАПЛАНОВАНО НА 1 КВАРТАЛ 2029 РОКУ. ПРОГНОЗОВАНА ДОХІДНІСТЬ ПІСЛЯ ЗАПУСКУ ГОТЕЛЮ СТАНОВИТЬ 8–10% РІЧНИХ, А ПОТЕНЦІАЛ КАПІТАЛІЗАЦІЇ АКТИВУ — ДО 30%. ПОЧАТКОВИЙ ВНЕСОК СТАНОВИТЬ 30% ВАРТОСТІ АПАРТАМЕНТУ — ВІД $42 442. РЕШТУ СУМИ МОЖНА СПЛАЧУВАТИ В РОЗТЕРМІНУВАННЯ ДО ДВОХ РОКІВ. … ВЛАСНИК ЗМОЖЕ ДО 30 ДНІВ НА РІК БЕЗКОШТОВНО ПРОЖИВАТИ У СВОЄМУ АПАРТАМЕНТІ, А РЕШТУ ЧАСУ ВІН ПРАЦЮВАТИМЕ РАЗОМ З УСІМ ГОТЕЛЕМ."
- Lalu infrastruktur dan jarak jalan lagi (air terjun Probiy ~6 menit, taman Gedzo 5 menit, restoran Hutsulshchyna 7 menit, jalur Dovbush ~15 menit).
- Akhir artikel, verbatim: "ДІЗНАЙТЕСЯ БІЛЬШЕ ПРО УМОВИ ІНВЕСТУВАННЯ ТА ОТРИМАЙТЕ ІНДИВІДУАЛЬНИЙ РОЗРАХУНОК Bridgeport Pay - ЗАЛИШТЕ ЗАЯВКУ ДЛЯ ЗВЯЗКУ З МЕНЕДЖЕРОМ".
- "НАСТУПНА СТАТТЯ — ТУРИСТИЧНИЙ ТА ІНВЕСТИЦІЙНИЙ ПОТЕНЦІАЛ ЯРЕМЧЕ / ЧОМУ САМЕ ТУТ ФОРМУЄТЬСЯ НОВИЙ ЦЕНТР ПРИБУТКОВОЇ НЕРУХОМОСТІ? — ЧИТАТИ ДАЛІ".
- CATATAN: mengklik kartu blog pertama kali mengubah URL tapi halaman awalnya masih menampilkan konten homepage dengan screenshot kosong tan solid — artikel tampil sesaat kemudian.

## 8. KOMPONEN & INTERAKSI

- Header sticky (tetap terlihat saat scroll); header yang sama di halaman artikel + tombol "НАЗАД".
- Preloader domba pixel saat load; kedua load homepage pertama layar kosong abu-abu gelap solid (0 gambar ter-decode).
- Gambar hero perlahan terungkap / membesar saat scroll; "Bridgeport Pay" pixel raksasa scroll-driven.
- Menu hamburger "МЕНЮ" — tidak dibuka saat observasi (BELUM TERAMATI).
- Toggle bahasa "EN" — tidak diklik saat observasi (BELUM TERAMATI).
- Tombol "ДІЗНАТИСЯ БІЛЬШЕ" / "ОБРАТИ АПАРТАМЕНТ" — tidak diklik saat observasi.
- Link "ЧИТАТИ ДАЛІ" / "ДИВИТИСЯ ВСІ" — "ЧИТАТИ ДАЛІ" pada artikel pertama diklik (membuka artikel blog); artikel lain tidak dibuka.
- Form "ЗАЛИШИТИ ЗАЯВКУ" — tidak diisi.
- Tidak ada cookie banner, popup, atau age gate.
- Tidak ada form yang diisi; tidak ada login; tidak ada pembelian.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Preloader domba pixel saat load (layar kosong abu-abu gelap solid dulu, lalu "Bridgeport Pay" emas pixel besar + domba pixel-art) | Load — seluruh halaman | Terverifikasi | tidak tercatat |
| 2 | Gambar hero perlahan terungkap / membesar saat scroll | Scroll — hero | Terverifikasi | tidak tercatat |
| 3 | "Bridgeport Pay" pixel raksasa sebagai elemen scroll-driven | Scroll — hero | Terverifikasi | tidak tercatat |
| 4 | Menu hamburger "МЕНЮ" terbuka | Klik — header | BELUM TERAMATI | tidak tercatat |
| 5 | Toggle bahasa "EN" mengganti bahasa halaman | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Form "ЗАЛИШИТИ ЗАЯВКУ" terkirim / menampilkan konfirmasi | Isi + klik — form | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Buka homepage → layar kosong abu-abu gelap solid (0 gambar ter-decode) → "Bridgeport Pay" emas pixel besar + domba pixel-art → header sticky → hero (foto hotel sunset pegunungan + badge + headline serif kapital besar) → intro ("ВІТАЄМО В Bridgeport Pay…" + "ДІЗНАТИСЯ БІЛЬШЕ") → strip statistik ("8-10%", "25%", "30%", "2029") → "ЧОМУ Bridgeport Pay" (4 item + teks) → "АПАРТАМЕНТИ" ("304", "37-106 М²", "2", "5", "6", "1 КВ 2029") → "ЛОКАЦІЯ" (waktu jalan 6 / 5 / 7 / 15 menit) → "ІНФРАСТРУКТУРА" (10 item) → kutipan FORBES UKRAINE → "ПЕРЕВАГИ" (3 item + teks) → "ПАРТНЕРИ" (6 nama) → "ІСТОРІЇ" (3 artikel) → form "ЗАЛИШИТИ ЗАЯВКУ" (tidak diisi) → footer ("ЛОКАЦІЯ…" + "ВІДДІЛИ ПРОДАЖІВ" + "+380 63 510 1101" + "© 2026 Bridgeport Pay. ВСІ ПРАВА ЗАХИЩЕНІ").
2. Klik "ЧИТАТИ ДАЛІ" pada artikel pertama → URL berubah tapi halaman awalnya masih menampilkan konten homepage dengan screenshot kosong tan solid → artikel tampil sesaat kemudian: tanggal "17/8/2026" → headline raksasa → sub-headline → isi 4 seksi → "НАСТУПНА СТАТТЯ…" → footer.
3. Alur menu "МЕНЮ", toggle "EN", tombol "ДІЗНАТИСЯ БІЛЬШЕ" / "ОБРАТИ АПАРТАМЕНТ", form "ЗАЛИШИТИ ЗАЯВКУ", artikel blog ke-2 dan ke-3: BELUM TERAMATI (tidak diklik / tidak dibuka).
   - CATATAN: email footer tersamarkan sebagai "[EMAIL PROTECTED]" — alamatnya tidak terbaca; jangan dikarang.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA alamat email yang terbaca di footer (tersamarkan "[EMAIL PROTECTED]").
- Tidak ada cookie banner, popup, atau age gate.
- Tidak ada form yang diisi di homepage.
- Tidak ada sign-in / login.
- Tidak ada transaksi / pembelian.

## 12. YANG BELUM PASTI

- KONTRADIKSI: potensi kapitalisasi homepage "25%" vs artikel "ДО 30%" — catat kedua sisi apa adanya, jangan selesaikan.
- Headline hero persis seperti diekstrak terpecah oleh font pixel — screenshot menunjukkan "Bridgeport Pay" pixel raksasa sebagai elemen hero dominan.
- Email footer tersamarkan "[EMAIL PROTECTED]" — alamatnya tidak terbaca; jangan dikarang.
- Menu "МЕНЮ", toggle bahasa "EN", tombol "ДІЗНАТИСЯ БІЛЬШЕ" / "ОБРАТИ АПАРТАМЕНТ", form "ЗАЛИШИТИ ЗАЯВКУ": BELUM TERAMATI (tidak diklik).
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://bridgeportpay.example — dicek terminal 27 Nov 2026, homepage 409.383 byte, CSS 2 file, total 132.769 karakter (Webflow `sondaven-dev.webflow.shared.a61a7c3e1.min.css` + `lenis@1.3.15/dist/lenis.css`).
- Font: KTF Metro Blueline, KTF Metro Roman.
- Warna token: tidak ada token `--ds-...`; hex tersering: #fff (15×), #ddd, #222, #e23d3d (6×, merah), #000.
- Elemen utama: tidak ada inline `style="...transition..."`; H1 class `p5 text-dark mob_a-center`; tidak ada `max-w-[...]` / grid-cols.
- Durasi & easing: animation shorthand hanya `spin .8s linear infinite` (spinner Webflow); @keyframes hanya `spin`. Nilai transition 1000ms (2×), 3000ms (1×) generik Webflow, tidak terpasang pada preloader domba pixel, reveal hero, atau teks pixel raksasa. Tidak ada cubic-bezier. Class `.transition_over` (overlay transisi halaman) ada tapi tanpa durasi di CSS.
- Layout & mobile: breakpoint min-width 768 px; radius 3px (2×); font-size tersering 14px/18px/12px.
- Yang BELUM TERAMATI: durasi preloader domba pixel, reveal/zoom gambar hero saat scroll, dan gerak teks pixel raksasa — semuanya IX2/JS tanpa durasi di CSS.
