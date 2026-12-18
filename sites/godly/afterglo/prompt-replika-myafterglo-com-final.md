# Prompt Replika 1:1 — Hearth & Mill Prime — https://hearthmillprime.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Hearth & Mill Prime — https://hearthmillprime.example

Gabungan No. 362 (DPS batch 33, Godly). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan header ("New" dan "About Us"), satu halaman kedua dibuka (About Us). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang diterima atau ditutup. Satu pengecualian demi visibilitas: hanya pop-up sale yang ditutup (bukan banner cookie) agar homepage bisa terlihat; banner cookie dibiarkan utuh.

## 1. Identitas

- Nama situs: Hearth & Mill Prime
- URL: https://hearthmillprime.example
- Jenis: E-commerce (produk perawatan diri intim, Montreal), satu homepage + halaman About Us.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; banner cookie ada di kanan bawah sepanjang kunjungan dan dibiarkan utuh.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hijau sage pucat / krem, teks hitam, huruf display serif hitam yang sangat besar untuk hero dan untuk "HI" di halaman kedua, sans-serif polos untuk badan teks dan navigasi, kartu produk merah muda pucat dan krem, tombol hitam dengan teks putih, kotak cookie putih di kanan bawah.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar pengumuman di paling atas, lalu header sticky — wordmark "Hearth & Mill Prime" di kiri, ikon pencarian/akun/tas di kanan, navigasi dua baris di bawahnya.
- Bar pengumuman, verbatim: "FREE SHIPPING ON ALL ORDERS OVER $100" / "VENDREDI FOUFOUNES — UP TO 30% OFF!".
- Navigasi header, verbatim: "New" / "Pleasure" / "Intimate Care" / "In the Mood" / "Body Parts" / "Community" / "About Us" / "(Vibes)" / "Fr" / "CAD $".
- Jumlah keranjang "0".
- Header tetap terlihat saat menggulir (sticky).

## 4. Hero

- Hero: "The sensual touch" raksasa dengan "TO YOUR EVERYDAY SELF-CARE", tombol "Start Exploring", dan beberapa foto miring dalam bingkai melengkung/oval.
- Foto-foto hero berada di posisi yang berbeda relatif terhadap teks saat halaman digulir (gerakan scroll-linked pada gambar-gambar melengkung) — gerakan scroll-linked ini Terverifikasi, durasi tidak tercatat.
- Strip berjalan di bawah hero: "FEEL YOUR (BEST) SELF ● WOMEN-OWNED ● BODY-SAFE ● SEX POSITIVE ● ( VIBES )" yang berulang — tampak seperti marquee yang berjalan, tetapi tidak ada gerakan teks yang teramati pada tangkapan layar diam yang diambil selama kunjungan; gerakannya TIDAK terverifikasi; durasi tidak tercatat.

## 5. Isi homepage

- Baris produk "New", "Vibrators", dan "Rings & Sleeves", masing-masing baris horizontal kartu produk dengan tombol "Previous"/"Next".
- Produk dan harga persis seperti yang ditampilkan (urutan seperti di laporan observasi; pembagian tiap produk ke baris "New" / "Vibrators" / "Rings & Sleeves" tidak terekam baris per baris di laporan — lihat §11):

Baris "New": "The Hearth & Mill Prime Lube $29.00" / "The Hearth & Mill Prime Mini Lube $19.00" / "Pillow Talk $179.00" / "The Hearth & Mill Prime Body Oil $35.00" / "Pillow Talk Mini $109.00" / "The Melt $35.00" / "Bump $35.00" / "Bare $119.00" / "Bump $25.00" / "The Hearth & Mill Prime Body Butter $35.00" / "The Hearth & Mill Prime Body Oil $32.00" / "The Lube Wand $30.00" / "The Body Wash $32.00" / "Pillow Talk $175.00" / "The Melt $29.00" / "The Hearth & Mill Prime Vibe $75.00" / "The Hearth & Mill Prime Lube $19.00" / "The Hearth & Mill Prime Wash $32.00" / "The Hearth & Mill Prime Lube $19.00" / "Vibe $65.00" / "Bump $35.00" / "Bump $25.00" / "The Hearth & Mill Prime Lube $29.00" / "Pillow Talk $199.00" / "Pillow Talk $99.00" / "Pillow Talk $149.00" / "Pillow Talk $169.00" / "Pillow Talk $75.00".

Baris "Vibrators": "The Hearth & Mill Prime Vibe $85.00" / "The Hearth & Mill Prime Vibe $85.00" / "Bump $30.00" / "The Hearth & Mill Prime Vibe $85.00" / "The Hearth & Mill Prime Vibe $115.00" / "The Hearth & Mill Prime Vibe $105.00" / "The Hearth & Mill Prime Vibe $95.00" / "The Hearth & Mill Prime Vibe $65.00" / "The Hearth & Mill Prime Vibe $85.00" / "The Hearth & Mill Prime Vibe $45.00" / "The Hearth & Mill Prime Vibe $95.00" / "The Hearth & Mill Prime Vibe $105.00" / "The Hearth & Mill Prime Vibe $145.00" / "The Hearth & Mill Prime Vibe $85.00" / "The Hearth & Mill Prime Vibe $85.00" / "The Hearth & Mill Prime Vibe $85.00".

Baris "Rings & Sleeves": "Bump $45.00" / "Bump $35.00" / "Bump $30.00" / "Bump $25.00" / "Bump $45.00" / "Bump $25.00" / "Bump $25.00" / "Bump $30.00" / "Bump $25.00" / "Bump $35.00" / "Bump $35.00" / "Bump $25.00" / "Bump $45.00" / "Bump $35.00" / "Bump $30.00" / "Bump $35.00" / "Bump $30.00" / "Bump $30.00" / "Bump $25.00" / "Bump $25.00" / "Bump $35.00" / "Bump $35.00" / "Bump $35.00" / "Bump $35.00" / "Bump $35.00" / "Bump $35.00" / "Bump $35.00" / "Bump $35.00" / "Bump $25.00" / "Bump $35.00".

- Intro: "WE'RE THE (BEST) AT WHAT WE DO" / "Hearth & Mill Prime offers a body-safe and high quality selection of everyday self-care essentials to help you feel like your best self, every day." / "What sets us apart? Learn more".
- Standar: "OUR STANDARDS" / "01" / "Thoughtfully Curated" / "Everything is body-safe, of the highest quality, and tested by our team." / "02" / "Pleasure for Every Body" / "Pleasure isn't one-size-fits-all, and neither is our collection. We curate for every body, every identity and every experience level." / "03" / "Education First" / "Every product comes with clear, honest guidance. We want you to feel confident in what you're choosing and how you're using it." / "04" / "Community-Driven" / "From our Fairy Godmothers to the voices shaping our journal, we're built with and for our community." / "We get it" / "OUR FAIRY GODMOTHERS ● MYMUNA . OUMAYMA . JOY . MORGAN . EMILIE . LAURA . ANNE . LEILA . ALYSSA . MARIE-PIER . LAURENCE . CLARA . AMELIE" / "We're endlessly grateful for the incredible people who help us bring our vision to life. We work with an ever-growing community of experts, artists, and advocates in the realms of sexuality, intimacy and well-being." / "IN THE MOOD" / "THE JOURNAL" / "Our Top Picks: A Curated Guide to Pleasure" / "Self-Care & Pleasure: How Intimacy Supports Well-Being" / "Everything You Need to Know About Lube".
- Strip nama "OUR FAIRY GODMOTHERS" tampak seperti marquee yang berjalan, tetapi tidak ada gerakan teks yang teramati — gerakannya TIDAK terverifikasi; durasi tidak tercatat.
- Newsletter: "KEEP IN TOUCH" / "GET UPDATES ON FUN STUFF YOU PROBABLY WANT TO KNOW ABOUT IN YOUR INBOX." / "Email address" / "Subscribe to newsletter" (kolom email tidak diisi).
- Halaman ini juga menampilkan daftar mata uang yang panjang (ALL, AMD, ANG, AUD, AWG, BAM, BBD, BIF, BOB, BSD, BWP, BZD, CAD, CDF, CHF, CRC, CVE, CZK, DJF, DKK, DOP, DZD, EGP, ETB, EUR, FKP, GBP, GMD, GNF, GTQ, GYD, HNL, HUF, ILS, ISK, JMD, JPY, KES, KMF, KYD, MAD, MDL, MKD, MUR, MWK, NGN, NIO, NZD, PEN, PLN, PYG, RON, RSD, RWF, SEK, SHP, SLL, STD, THB, TTD, TZS, UAH, UGX, USD, UYU, XAF, XCD, XOF) dan menu drop-down lengkap untuk Pleasure, Intimate Care, In the Mood, dan Body Parts — tidak semuanya dikutip di atas secara penuh.

## 6. Footer

- Footer dengan kolom Menu / Support, tautan sosial, dan kredit.
- Teks verbatim: "Menu" / "Shop All" / "About Us" / "Community" / "(Vibes)" / "Support" / "Shipping & Returns" / "Help & FAQ" / "Terms & Conditions" / "Privacy Policy" / "Contact" / "Login" / "Cookie preferences" / "Follow Us" / "© 2026 The Hearth & Mill Prime Company Inc." / "Website design by Louis Paquet" / "Coded by Domaine Public & Luc Lapierre".

## 7. Halaman kedua — About Us (https://hearthmillprime.example)

- Teks yang terlihat, verbatim: "HI" / "NICE" / "TO MEET" / "YOU" (huruf-huruf serif tersebar yang sangat besar, dengan foto miring yang menumpuk kata-kata) / "We're here to help you feel confident, explore your curiosity and define what pleasure means to you." / "Our vision is one where all humans have the freedom to explore their sensuality and what brings them their greatest pleasures — without judgement and with full confidence in the products they chose." / "WE PROMISE TO INSPIRE HUMAN SENSUALITY, SHARE INTIMATE KNOWLEDGE AND ENCOURAGE PLEASURE. REPEATEDLY." / "WE OFFER BODY-SAFE, QUALITY INTIMATE PRODUCTS DEVOTED TO IMPROVING YOUR EVERYDAY SELF-CARE RITUAL." / "LET'S EXPLORE THE WORLDS OF PLEASURE TOGETHER AND EMPOWER ONE ANOTHER TOWARDS FEELING OUR(BEST)SELVES." / "Hey there, this is us!" / "Sexuality is deeply rooted in how Kim navigates herself, others, and the world. Growing up in an environment where intimacy was unspoken and shameful, she searched for answers through numerous and diverse experiences. For her, sex takes on multiple dimensions: physiological, interpersonal, cultural, and emotional. Through Hearth & Mill Prime, Kim wishes to introduce tools to encourage learning, connection, freedom, and self-expression." / "KIM LEVAN ● MONTREAL" / "Born into a culture where affection and intimacy is lived in silence, Khoa is determined to create a shift in perspective and empower more humans to celebrate their identities through their sexuality. For Khoa, Hearth & Mill Prime represents an opportunity to address intimacy freely and inclusively. He thinks Hearth & Mill Prime's artistic direction outside of the normative framework to highlight each individual and celebrate sexuality as an integral part of well-being." / "KHOA LÊ ● MONTREAL" / "Pleasure" / "is human" / "We believe pleasure has no gender, age, or orientation, and that feeling good is a universal right & need." / "Curiosity &" / "open-mindedness" / "Whatever sparks your sensual side, we support and encourage it wholeheartedly." / "Confident" / "Self-care" / "Sit back and relax. We carefully choose our products so you can feel good about what you put on and in your body." / "Be kind" / "& feel good" / "Satisfaction reaches an all-time high when you're kind — to yourself, and others." / "Don't be a stranger, come say hello!" / "Contact Us" / "Follow Us" / "Subscribe to our Newsletter" / "GET UPDATES ON FUN STUFF YOU PROBABLY WANT TO KNOW ABOUT IN YOUR INBOX." / "Email address" / "Subscribe to newsletter" / footer dan banner cookie sama seperti di homepage.
- Animasi di halaman ini: tidak ada yang teramati — huruf-huruf tersebar "HI NICE TO MEET YOU" dan foto miring itu statis dalam tangkapan layar; gambar-gambar memuat dengan lambat. Durasi: tidak tercatat.

## 8. Animasi

- Load: kedua pemuatan mula-mula menampilkan layar kosong krem pucat selama beberapa detik — halaman baru ter-render setelah menunggu sekitar 5 detik dan/atau digulir. Tidak ada grafik loader yang terlihat. Pop-up sale muncul di tengah di atas hero saat pemuatan; banner cookie berada di kanan bawah sepanjang kunjungan dan dibiarkan utuh. Rendering lambat, bukan animasi; durasi tidak tercatat.
- Scroll: foto-foto hero berada di posisi yang berbeda relatif terhadap teks saat halaman digulir (gerakan scroll-linked pada gambar-gambar melengkung); tidak ada slide atau fade otonom yang tertangkap dan tidak ada durasi yang terukur — durasi tidak tercatat. Gerakan scroll-linked foto hero ini Terverifikasi.
- Strip "FEEL YOUR (BEST) SELF" dan strip nama "OUR FAIRY GODMOTHERS" tampak seperti marquee yang berjalan, tetapi tidak ada gerakan teks yang teramati pada tangkapan layar diam yang diambil selama kunjungan — gerakannya TIDAK terverifikasi; durasi tidak tercatat.
- Halaman ini menampilkan tombol "(Vibes)" dan, dalam struktur halaman, kontrol "STOP VIBRATING" yang mengisyaratkan efek vibrasi, tetapi tidak ada vibrasi elemen apa pun yang teramati pada tangkapan layar mana pun dan kontrol itu tidak diklik (tombol aksi, di luar tugas) — vibrasi TIDAK terverifikasi; durasi tidak tercatat.
- Pop-up sale: pop-up sudah ada saat pemuatan dan tertutup instan saat mengklik tanda silang "Close", tanpa gerakan slide atau fade yang teramati — membuka/menutup tanpa gerakan yang teramati tidak dihitung sebagai animasi.
- Hover, diulang dua kali pada "New" dan "About Us": "About Us" mendapat garis bawah saat di-hover dan "New" tidak menunjukkan perubahan yang terlihat; keduanya perubahan keadaan instan tanpa gerakan, bukan animasi. Gambar-gambar produk di bagian bawah halaman terlihat sebagian memudar saat memuat — pemuatan gambar yang lambat, bukan animasi. Semua durasi: tidak tercatat.
- Animasi bergerak yang terverifikasi: tidak ada yang durasinya terukur.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll: foto-foto hero berada di posisi yang berbeda relatif terhadap teks saat halaman digulir (gerakan scroll-linked pada gambar-gambar melengkung) | Scroll, hero | Terverifikasi | tidak tercatat |
| 2 | Load: konten muncul setelah jeda (layar kosong krem pucat beberapa detik) | Load, homepage | BELUM TERAMATI (rendering lambat, bukan animasi) | tidak tercatat |
| 3 | Strip "FEEL YOUR (BEST) SELF ● WOMEN-OWNED ● BODY-SAFE ● SEX POSITIVE ● ( VIBES )" | Strip di bawah hero | BELUM TERAMATI (tampak seperti marquee yang berjalan, tetapi tidak ada gerakan teks yang teramati) | tidak tercatat |
| 4 | Strip nama "OUR FAIRY GODMOTHERS ● MYMUNA . OUMAYMA . JOY . MORGAN . EMILIE . LAURA . ANNE . LEILA . ALYSSA . MARIE-PIER . LAURENCE . CLARA . AMELIE" | Bagian godmothers | BELUM TERAMATI (tidak ada gerakan teks yang teramati) | tidak tercatat |
| 5 | Vibrasi (tombol "(Vibes)", kontrol "STOP VIBRATING") | Homepage | BELUM TERAMATI (tidak ada vibrasi elemen apa pun yang teramati; kontrol tidak diklik) | tidak tercatat |
| 6 | Pop-up sale: tertutup saat mengklik "Close" | Pop-up saat load | BELUM TERAMATI (tertutup instan, tanpa gerakan slide atau fade yang teramati) | tidak tercatat |
| 7 | Hover pada "New" dan "About Us" | Hover, header | BELUM TERAMATI ("About Us" mendapat garis bawah, "New" tanpa perubahan; keduanya perubahan keadaan instan tanpa gerakan) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 6 animasi.

## 9. Alur

Homepage: bar pengumuman — header sticky ("Hearth & Mill Prime", ikon pencarian/akun/tas, navigasi dua baris, "Fr", "CAD $", keranjang "0") — hero ("The sensual touch", "TO YOUR EVERYDAY SELF-CARE", "Start Exploring", foto-foto miring) — strip "FEEL YOUR (BEST) SELF …" — baris produk "New" / "Vibrators" / "Rings & Sleeves" (tombol "Previous"/"Next" tiap baris) — intro "WE'RE THE (BEST) AT WHAT WE DO" — "OUR STANDARDS" 01–04 — "OUR FAIRY GODMOTHERS" — "IN THE MOOD — THE JOURNAL" — newsletter "KEEP IN TOUCH" — footer. Klik "About Us" membuka halaman About Us; footer sama seperti di homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nilai CSS rail 50s linear, Floating 14s/16s/10s, vibeFloating 120s, dan vibrate .05s (lihat section INSPEKSI TERMINAL pada prompt.md) hanya ada di section terminal — browser TIDAK melihat gerakan strip marquee maupun vibrasi apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun, tidak direplika sebagai gerakan di build, dan kedua strip dibangun statis.
- Pembagian tiap produk ke baris "New" / "Vibrators" / "Rings & Sleeves" tidak terekam baris per baris di laporan observasi — build menampilkan daftar produk lengkap verbatim dalam urutan seperti di laporan, dibagi ke tiga baris mengikuti urutan itu; pembagian baris ini ditandai sebagai mengikuti urutan laporan, bukan data baris yang terekam.
- Foto hero, foto produk, foto halaman About Us, dan foto-foto lain diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Tombol "(Vibes)" dan kontrol "STOP VIBRATING" tidak diklik saat observasi — di build, "(Vibes)" adalah kontrol data-dead dan tidak ada efek vibrasi.
- Daftar mata uang yang panjang dan menu drop-down lengkap (Pleasure, Intimate Care, In the Mood, Body Parts) tidak dikutip penuh di laporan — di build hanya "CAD $" dan nama-nama menu navigasi yang ditampilkan; daftar mata uang dan isi drop-down tidak dikarang.
- Tombol "Previous"/"Next" tiap baris produk di build menggeser baris secara horizontal (tanpa gerakan animasi yang diklaim); kolom email newsletter tidak diisi dan tombol "Subscribe to newsletter" tidak mengirim apa pun.
- Tautan navigasi selain "About Us" tidak dibuka saat observasi — di build, tautan itu adalah tautan data-dead; hanya "About Us" yang menampilkan tampilan halaman kedua.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Pop-up sale, verbatim (dicatat sebagai teks yang terlihat; JANGAN direplika): "SPEND LESS, FEEL MORE." / "Vendredi Foufounes is back, and it's juicier than ever." / "Save up to 30% on almost everything" / "Get 10% off $50+" / "Get 20% off $100+" / "Get 25% off $200+" / "Get 30% off $300+" / "No code needed, discounts apply automatically at checkout." / "Sale ends Dec 2 at 11:59 PM (EST)." / "Start exploring" / "Close".
- Banner cookie (dibiarkan utuh, tidak disentuh), verbatim (dicatat sebagai teks yang terlihat; JANGAN direplika): "We value your privacy" / "We and our partners use cookies and other technologies to improve your experience, measure performance, and tailor marketing." / "Accept" / "Decline" / "Manage preferences" / "Privacy Policy".
- Nilai CSS rail 50s linear, Floating 14s/16s/10s, vibeFloating 120s, vibrate .05s, dan modal .25s/.35s (lihat section INSPEKSI TERMINAL pada prompt.md): browser tidak melihat gerakan strip marquee maupun vibrasi apa pun — nilai ini tidak direplika sebagai gerakan di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://hearthmillprime.example (Shopify) — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 428.155 byte (HTTP 200), CSS 3 file, 215.892 karakter.
- File CSS: `cdn/shop/t/5/assets/main.css` (200.703 byte — CSS tema utama); `cdn/shop/t/5/assets/ams_storefront_settings.css` (1.374 byte); `cdn/shopifycloud/portable-wallets/latest/accelerated-checkout-backwards-compat.css` (13.812 byte — checkout Shopify, bukan tema).
- Font: **Aeonik** (sans, utama) + **Cardinal Fruit** (serif, judul intro). `@font-face`: Aeonik, Cardinal Fruit, swiper-icons.
- Warna token: `--cc-bg:#F3F2EC` (krem latar), `--cc-btn-primary-bg:#131313`, `--cc-btn-primary-hover-bg:#FAFAF6`, `--cc-btn-primary-hover-color:#131313`, `--cc-btn-secondary-bg:#CFCEC9`; hex tersering: `#131313` (61×), `#f3f2ec` (49×), `#000` (43×), `#fff` (19×), `#cbc9bd` (19×), aksen `#f68e6d`, `#fa5d42`.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Transisi tersering | `transform .3s cubic-bezier(.215,.61,.355,1)` (19× — 300 ms); lalu `transform/opacity .6s cubic-bezier(.38,.005,.215,1)` (600 ms); `opacity .3s` / `color .3s` easing yang sama; `background-color .15s ease` (150 ms); `.25s ease` (250 ms) |
| Modal/consent | `--cc-modal-transition-duration:.25s` default (250 ms), `.35s` varian bar (350 ms), `0s` saat `prefers-reduced-motion` |
| `rail` | `rail 50s linear infinite` (rel/marquee hero) |
| `Floating` | `Floating 14s ease-in-out infinite`; `FloatingArticle 16s`; `FloatingArticleMobile 16s`; `FloatingReverse 10s` |
| `vibeFloating-1…8` | `vibeFloating-1…8 120s linear infinite` (gambar modal vibes, hanya saat `html.is-vibrating`) |
| `vibrate` | `vibrate .05s infinite linear` (50 ms — getar mikro) |
| Spinner/loading | `swiper-preloader-spin 1s linear infinite`; `spinner 1.2s cubic-bezier(.5,0,.5,1) infinite`; `shopify-dash 1.4s ease-in-out infinite` + `shopify-rotator 1.4s linear infinite` (checkout) |
| Keyframes | Floating, FloatingArticle, FloatingArticleMobile, FloatingReverse, rail, shopify-dash, shopify-rotator, spinner, swiper-preloader-spin, vibeFloating-1–8, vibrate, vibrateMedium, vibrateSmall, vibrateXSmall, acceleratedCheckoutLoadingSkeleton (4s ease) |
| Easing tersering | `cubic-bezier(.215,.61,.355,1)` (80×), `cubic-bezier(.38,.005,.215,1)` (42×), `ease` (28×) |
| `prefers-reduced-motion` | ada (1 aturan) |

- Radius: tersering **5px** (16×), lalu 100% / 50% (lingkaran, 14×/9×), 10px (5×), 3px/4px, 16px, 8px. `--cc-btn-border-radius:.4rem`, `--cc-modal-border-radius:.5rem`.
- Ukuran teks: tersering 1rem (21×); H1 hero `.c-hero_title`: **20vw (≤699px)** / **14vw (700–999px)**; `.-h1` default 9.2vw (line-height .9); `.c-home-intro_title`: 13vw (aturan default), 25vw (aturan media — pemetaan breakpoint tidak dipetakan persis dari CSS). Font-size besar lain: 5.5555555556rem (100px), 3.0555555556rem (55px), 2.2222222222rem (40px).
- Layout & mobile: breakpoint **699/700px, 999/1000px, 1200px** (tersering), lalu 500px, 1600/2000/2400px. Grid: `1fr`, `1fr 1fr`, `1fr 1fr 1fr`, `1fr 1fr 1fr 1fr`, `2fr 1fr`. Tidak ada class `max-w-[...]` (bukan Tailwind); max-width eksplisit tidak dominan.
- H1/container/grid: **2× `<h1>` di HTML mentah** — `<h1 class="c-heading -h1 || c-hero_title || c-split-text">` dan `<h1 class="c-home-intro_title || u-vibrate -small">`. Inline `style="...transition..."`: 0.
- Yang BELUM TERAMATI: pemetaan breakpoint pasti untuk ukuran `.-h1` 5.56rem / 3.06rem dan `.c-home-intro_title` 25vw (aturan media ada, breakpoint-nya tidak dipetakan persis).
- Pemetaan ke §8A: nilai `rail` 50s, Floating 14s/16s/10s, vibeFloating 120s, dan `vibrate` .05s TIDAK dipetakan ke baris §8A mana pun — browser tidak melihat gerakan strip marquee maupun vibrasi apa pun. Satu-satunya baris Terverifikasi (§8A No. 1, foto hero scroll-linked) tetap "tidak tercatat" karena tidak ada durasi yang terukur. Semua baris §8A lain juga "tidak tercatat".
