# Spesifikasi — Bridgeport Pay Plus (batch 246, #1227)

Situs: https://bridgeportpayplus.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — Tilda).

## §1 Ringkasan
- Homepage: https://bridgeportpayplus.example — judul "Юридическая компания «Росбанкрот»". Tidak ada redirect yang diamati.
- Panel pemblokir SEEN: satu panel chat pop-up muncul tanpa klik, selama scrolling beranda (pertama SEEN sekitar langkah scroll 0,7 layar ke-11–12). String persis singkat SEEN di dalamnya: "Здравствуйте! Я могу вам чем-то помочь?" dan "Введите сообщение". Headernya SEEN sebagai "Иванова Наталья" dengan "Онлайн". Panel tidak ditutup, sesuai instruksi. Sejak itu ia tetap fixed di kanan dan menutupi konten halaman kanan, termasuk sebagian footer.
- Tidak ada banner cookie, modal, sign-in wall, atau bot check yang SEEN di keenam halaman.
- Yang tetap menempel saat scrolling: header putih (logo "РОСБАНКРОТ", navigasi "Услуги", "Тарифы", "Информация", "Вакансии", "Контакты", telepon "8 800 505 68 68" dan "Заказать звонок"); gelembung chat biru di kanan bawah; dan, dari sekitar langkah scroll ke-9, tombol bundar hijau kedua di kanan bawah. Panel chat yang terbuka juga tetap fixed setelah terbuka.
- Scrolling bekerja secara keseluruhan: scroll ~0,7 layar berulang menggerakkan beranda ke bawah dan mencapai footer, dan scroll lebih lanjut tidak bergerak melewatinya. Namun satu screenshot di tengah kembali menunjukkan area statistik/promo setelah area "Главные причины" / "Гарантии" sudah terlihat, sebelum scrolling berlanjut ke bawah lagi.
- Home: tekan Home sekali TIDAK mengembalikan halaman ke atas — screenshot setelah ditekan masih menunjukkan area formulir/footer.
- Reload: reload sekali bekerja, tapi juga tidak mengembalikan halaman ke atas; ia memulihkan posisi scroll yang sama di formulir/footer. Setelah reload panel chat menciut lagi menjadi hanya gelembung biru; konten lain yang ditampilkan tidak berubah.
- H1: TIDAK ADA — tidak ada elemen H1 di listing halaman. Teks hero besar bukan H1 di listing.
- Sub-copy, DIRINGKAS: pengunjung diajak meninggalkan nomor telepon untuk mendapat konsultasi, diskon 10% atau peluang bangkrut gratis.
- Heading dalam urutan halaman (semua level 2 di listing): H2 "Мы избавляем от долгов и берем на себя ответственность" — SEEN; H2 "Два принципа нашей работы" — SEEN; H2 "Подготовка пакета документов и подача в суд" — listing-only; H2 "Главные причины банкротства россиян" — SEEN; H2 "Гарантии" — SEEN; H2 "Сразу после процедуры вы имеете право:" — SEEN; H2 "Наслаждайтесь жизнью без долгов!" — SEEN; H2 "Давайте развеем мифы о банкротстве" — SEEN; H2 "Наши специалисты" — SEEN; H2 "Готовы избавиться от долгов?" — SEEN.
- Produk/layanan unggulan: SEEN: "Решим проблему или вернем деньги"; "Простота процедуры банкротства"; promo "Пакет Юридическая и физическая защита от коллекторов в подарок"; kartu penyebab "Автокредит", "Микрозаймы", "Ипотека", "Кредитные карты"; jaminan "Прозрачность", "Спокойствие", "Безопасность", "Легальность"; spesialis "Сергей Селин". Listing-only: "Потребительский кредит", "Займы под залог автомобиля", "Расторжение брачного договора", "Банкротство ИП", "Списание задолженностей по ЖКХ", "Банкротство без арбитражного управляющего", jaminan "Освобождение" dan "Защищенность", dan tautan footer "Банкротство для пенсионеров", "Бесплатное банкротство", "Психологическая помощь".
- Harga di beranda: tidak ada — tidak ada harga yang SEEN dan tidak ada harga di listing beranda.
- Fakta beranda lain SEEN: statistik "10 лет", "15000" dan "100% сохранили" (dengan kata-kata di sekitarnya sebagian terpotong di screenshot); gambar bergaya video SEEN menunjukkan wanita berjaket kuning dan pria dengan ular di leher, dengan lingkaran gelap berlabel "Смотреть ролик"; promo SEEN menyatakan paket perlindungan dari kolektor adalah hadiah dan promosi berjalan "до конца 2026 года"; seksi konsultasi Telegram SEEN; pertanyaan mitos SEEN (5, lihat §3); seksi formulir SEEN memiliki kolom berlabel "Фамилия", "Имя", "Отчество", "+7" dan "Регион".
- NAMA testimoni: tidak ada — tidak ada seksi testimoni/ulasan dan tidak ada nama testimoni yang SEEN, dan tidak ada di listing beranda. "Отзывы" hanya muncul sebagai tautan footer (listing-only).
- Detail kontak footer sebagai string persis SEEN: "8 800 505 68 68" dan "© Росбанкрот, 2025". Tidak ada alamat email dan tidak ada alamat pos yang SEEN di footer, dan tidak ada di listing footer. Kolom tautan footer SEEN termasuk "Главная", "Тарифы", "Акции", "Вакансии", "Контакты", "Кейсы", "Отзывы", "Вопрос/Ответ", "База знаний" dan "Политика конфиденциальности". Sebagian footer kanan tertutup panel chat yang terbuka.
- Jumlah video dan iframe dari listing halaman: 0 elemen `<video>` di listing; 2 entri iframe di listing — "Сервис защиты от ботов Botfaqtor" dan, bersarang di dalamnya, "JivoSocial - Widget Frame". Kontrol "Смотреть ролик" listing-only sebagai tombol/dialog; tidak ada video yang diputar, sesuai instruksi.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada video autoplay, gerakan carousel, atau animasi hitung yang jelas diamati di screenshot. Konten muncul seiring scrolling. Satu-satunya perubahan yang diamati tanpa klik adalah panel chat yang membuka/melebar selama scrolling.
- Kegagalan pemuatan / area kosong: di setiap screenshot browser melaporkan 0 gambar pending dan 0 gambar HTML yang tidak tersedia, dan tidak ada ikon gambar rusak yang SEEN. Namun, pada langkah scroll pertama pita biru solid tinggi tanpa teks atau gambar SEEN antara hero dan seksi statistik. Di atas, gambar hero hanya terlihat sebagian di tepi kanan. Halaman 404 (lihat §4) sebaliknya halaman putih kosong.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero biru solid + statistik + Dua prinsip + dokumen + penyebab + Garansi + setelah prosedur + Nikmati hidup + mitos + spesialis + formulir + footer + panel chat).
- `pricing.html` — H1 "Тарифы Росбанкрот" SEEN + kartu tarif "Пенсионный*" 80,000 руб / 8,000 руб/мес, "Оптимальный" 100,000 руб / 10,000 руб/мес, "Максимальный" 150,000 руб / 15,000 руб/мес (sebagian SEEN) + "Включено во все тарифы".
- `about.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `blog.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `contact.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `careers.html` — halaman 404 (tanpa H1; "404" + "Страница не найдена" + tombol biru "На главную").
- `style.css` — gaya (header fixed; hero biru; panel chat fixed).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: hero biru solid. Header: logo "РОСБАНКРОТ" kuning/putih, navigasi "Услуги", "Тарифы", "Информация", "Вакансии", "Контакты", "8 800 505 68 68", "Режим работы: 9:00 – 20:00", tombol kuning "Заказать звонок". Teks hero putih besar SEEN: "Утопаете в кредитах? Спасение есть!" Di bawahnya sub-copy diringkas (lihat §1). Tombol kuning "Заказать звонок" SEEN di bawahnya. Di tepi kanan hanya bentuk gelap kecil / gambar sebagian yang SEEN; tidak ada gambar hero lengkap yang terlihat di screenshot atas.
- H1: TIDAK ADA (teks hero teks biasa).
- Ringkasan: pengunjung diajak meninggalkan nomor telepon untuk mendapat konsultasi, diskon 10% atau peluang bangkrut gratis (lihat §1).
- Heading dalam urutan halaman (semua H2, SEEN kecuali dicatat listing-only): "Мы избавляем от долгов и берем на себя ответственность"; "Два принципа нашей работы"; "Подготовка пакета документов и подача в суд" (listing-only); "Главные причины банкротства россиян"; "Гарантии"; "Сразу после процедуры вы имеете право:"; "Наслаждайтесь жизнью без долгов!"; "Давайте развеем мифы о банкротстве"; "Наши специалисты"; "Готовы избавиться от долгов?".
- Produk/layanan: "Решим проблему или вернем деньги"; "Простота процедуры банкротства"; promo "Пакет Юридическая и физическая защита от коллекторов в подарок" ("до конца 2026 года"); kartu penyebab "Автокредит", "Микрозаймы", "Ипотека", "Кредитные карты" (+ listing-only: "Потребительский кредит", "Займы под залог автомобиля", "Расторжение брачного договора", "Банкротство ИП", "Списание задолженностей по ЖКХ", "Банкротство без арбитражного управляющего"); jaminan "Прозрачность", "Спокойствие", "Безопасность", "Легальность" (+ listing-only "Освобождение", "Защищенность"); spesialis "Сергей Селин".
- Statistik SEEN: "10 лет", "15000", "100% сохранили".
- Pertanyaan mitos SEEN: "Смогу ли я после процедуры брать новые кредиты?"; "Могу ли я открыть свой бизнес после процедуры?"; "Сможет ли банк оспорить банкротство?"; "Смогу ли я выехать за границу после банкротства?"; "Заберут ли у меня единственное жилье?".
- Formulir: kolom "Фамилия", "Имя", "Отчество", "+7", "Регион".
- Kontrol "Смотреть ролик" — panel berlabel, BUKAN pemutar video (0 video di listing).
- Iframe: 2 di listing ("Сервис защиты от ботов Botfaqtor" + "JivoSocial - Widget Frame") — panel berlabel, BUKAN iframe asli.
- Footer: "8 800 505 68 68"; "© Росбанкрот, 2025"; tautan "Главная", "Тарифы", "Акции", "Вакансии", "Контакты", "Кейсы", "Отзывы", "Вопрос/Ответ", "База знаний", "Политика конфиденциальности"; "Банкротство для пенсионеров", "Бесплатное банкротство", "Психологическая помощь". Tidak ada email/alamat pos.
- Panel chat: "Иванова Наталья" + "Онлайн" + "Здравствуйте! Я могу вам чем-то помочь?" + "Введите сообщение" (SEEN; tidak pernah ditutup).
- Varian setelah reload: konten beranda yang sama di posisi scroll formulir/footer yang sama; header, formulir dan footer tidak berubah; panel chat menciut menjadi hanya gelembung biru.

## §4 Sub-halaman
- /pricing: H1 "Тарифы Росбанкрот" (SEEN). Fakta kunci di atas SEEN: teks pengantar, diringkas, tentang memilih tarif berdasarkan biaya dan layanan, tanpa pembayaran di muka dan tanpa pembayaran tersembunyi; kartu tarif SEEN termasuk "Пенсионный*" — "80,000 руб" / "8,000 руб/мес", "Оптимальный" — "100,000 руб" / "10,000 руб/мес", dan, sebagian SEEN di tepi kanan, "Максимальный" — "150,000 руб" / "15,000 руб/мес". Kartu "Включено во все тарифы" juga sebagian SEEN.
- /about: H1 TIDAK ADA. Atas SEEN hanya: "404", "Страница не найдена", tombol biru "На главную". Tidak ada konten about yang diamati; dicoba ulang sekali, 404 yang sama.
- /blog: H1 TIDAK ADA. Atas SEEN hanya: "404", "Страница не найдена", tombol biru "На главную". Tidak ada konten blog yang diamati; dicoba ulang sekali, 404 yang sama.
- /contact: H1 TIDAK ADA. Atas SEEN hanya: "404", "Страница не найдена", tombol biru "На главную". Tidak ada konten contact yang diamati; dicoba ulang sekali, 404 yang sama.
- /careers: H1 TIDAK ADA. Atas SEEN hanya: "404", "Страница не найдена", tombol biru "На главную". Tidak ada konten careers yang diamati; dicoba ulang sekali, 404 yang sama.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 2 di listing; 0 di HTML mentah (widget dibuat JS). Gambar: 42 `<img>` di HTML mentah.
- Gerakan: tidak ada video autoplay, gerakan carousel, atau animasi hitung yang jelas diamati di screenshot. Konten muncul seiring scrolling. Satu-satunya perubahan yang diamati tanpa klik adalah panel chat yang membuka/melebar selama scrolling.
- Loading: 0 gambar pending dan 0 gambar HTML yang tidak tersedia di setiap screenshot; pita biru solid tinggi tanpa teks/gambar SEEN antara hero dan seksi statistik pada langkah scroll pertama; gambar hero hanya terlihat sebagian di tepi kanan.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'ProximaNova' (Arial fallback); Roboto; tfutura (font-family:'ProximaNova',Arial,sans-serif).
- Warna token: biru gelap #24345e; biru terang #5983eb; hijau #199c68; merah #f95d51; abu #262626 / #292929 / #f8f8f8.
- Elemen utama: situs Tilda (tilda-animation-2.0, tilda-forms-1.0, tilda-grid-3.0, tilda-blocks-page22144959); header fixed teramati di browser — aturan position header tidak ditemukan di CSS yang diambil; `.t396__artboard { position:relative; width:100%; height:100vh }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): fadeInUp .7s cubic-bezier(.22,.65,.2,1); fadeInDown .7s cubic-bezier(.22,.65,.2,1); fadeInLeft .7s cubic-bezier(.22,.65,.2,1); fadeInRight .7s cubic-bezier(.22,.65,.2,1); fadeInLeftGradient / fadeInRightGradient 1s cubic-bezier(.22,1,.36,1); fade-in .7s; fade-out .4s; t-submit-spinner .6s/.7s linear infinite; t-menuwidgeticons__pulse-anim .6s/.7s; slideUpMobile .5s forwards; letterBounceInUp .36s ease-out.
- Transisi: all 0.4s cubic-bezier(0, 0, 0.8, 1.0); all .2s; all 0.1s ease; 0.3s ease-in-out; color .3s ease; max-height 0.3s cubic-bezier(.19,1,.22,1).
- Keyframes: fade-in, fade-out, fadeIn, fadeInDown, fadeInLeft, fadeInLeftGradient, fadeInRight, fadeInRightGradient, fadeInUp, letterBounceInUp, move-down, move-up, slideUpMobile, t-button-hover-animation, t-menuwidgeticons__pulse-anim, t-submit-spinner, t708__btn-pulsate, t708__pulsate, textFadeInDown/Left/Right/Up, tn-icon-animation-*.
- Easing tersering: ease-in-out ×933; cubic-bezier(.22,.65,.2,1) ×22; ease ×10; cubic-bezier(.22,1,.36,1) ×8.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 2 di listing (Botfaqtor + JivoSocial, dibuat JS); 0 di HTML mentah. Gambar: 42 `<img>` di HTML mentah.
- Area kosong: pita biru solid tinggi tanpa teks/gambar SEEN antara hero dan seksi statistik pada langkah scroll pertama; halaman 404 putih kosong.

## §10 Testimoni
- Tidak ada — tidak ada seksi testimoni/ulasan dan tidak ada nama testimoni yang SEEN, dan tidak ada di listing beranda. "Отзывы" hanya muncul sebagai tautan footer (listing-only).

## §11 Harga
- Beranda: tidak ada harga — tidak ada harga yang SEEN dan tidak ada harga di listing beranda.
- /pricing: "Пенсионный*" — "80,000 руб" / "8,000 руб/мес"; "Оптимальный" — "100,000 руб" / "10,000 руб/мес"; "Максимальный" — "150,000 руб" / "15,000 руб/мес" (sebagian SEEN di tepi kanan).
- Tidak ada literal "USD" di HTML mentah (0 penyebutan).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×0, listing ×0 — sama (beranda tanpa H1; /pricing H1 "Тарифы Росбанкрот" SEEN).
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah 0, listing 2 — widget Botfaqtor dan JivoSocial dibuat oleh JS saat runtime (skrip keduanya ada di HTML mentah); build memakai panel berlabel, menunggu Moy.
- Raw vs browser — H1 /pricing: H1 "Тарифы Росбанкрот" SEEN di browser; tidak ada H1 di HTML mentah beranda (halaman /pricing tidak diambil terminal).
- Home tidak mengembalikan halaman ke atas; reload memulihkan posisi scroll footer — penyebab persis tidak diamati.
- Jalur alternatif di listing beranda (/o-kompanii, /kontakty, /vakansii, /baza-znaniy) tidak dibuka — tugas hanya meminta lima URL langsung yang dinyatakan, atas saja.
