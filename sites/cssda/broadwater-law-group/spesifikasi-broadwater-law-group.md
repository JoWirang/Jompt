# Spesifikasi — Alder Systems Two (batch 247, #1231)

Situs: https://aldersystemstwo.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://aldersystemstwo.example — judul "West Virginia Bankruptcy and Debt Collector Harassment Attorneys". Redirect ke www diamati untuk beranda dan /blog.
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang SEEN. Satu-satunya elemen terkait CAPTCHA adalah reCAPTCHA tak terlihat — 1 iframe di formulir konsultasi beranda dan lencana kecilnya yang fixed di kanan bawah layar; ia tidak pernah meminta interaksi.
- Yang tetap menempel saat scrolling: header navy gelap (logo, navigasi, "FREE CALL 24/7", "304-574-2727", ikon pencarian) dan lencana reCAPTCHA di kanan bawah.
- Scrolling bekerja normal dari hero ke footer dalam langkah ~0,7 layar. Home bekerja: kembali ke atas/hero. Reload bekerja: beranda dimuat ulang ke URL, judul dan tampilan atas yang sama, tanpa varian.
- H1: "BANKRUPTCY LAWYERS SERVING WEST VIRGINIA" — SEEN.
- Sub-copy, DIRINGKAS: seksi hero dan "West Virginians Helping West Virginians" menampilkan firma sebagai pengacara kebangkrutan dan debt-collection West Virginia yang menawarkan konsultasi gratis dan menjelaskan bahwa kebangkrutan dapat menghentikan pelecehan, gugatan, garnishment dan repossession; seksi "Serving West Virginia" menyebut firma melayani klien di seluruh negara bagian, termasuk Charleston, Huntington, Beckley, Parkersburg, Morgantown, Wheeling, Martinsburg, Fairmont, Clarksburg, Oak Hill dan Fayetteville; copy area praktik merangkum bantuan kebangkrutan, pelecehan kolektor, repossession, lemon law, pencurian identitas, pelaporan kredit, FDCPA dan TCPA; seksi "How Does Bankruptcy Work?" merangkum Chapter 7 dan Chapter 13 dan menjawab lima pertanyaan FAQ; seksi hasil merangkum settlement pelecehan debt-collector.
- Heading dalam urutan halaman (SEEN vs listing-only): H2 "WEST VIRGINIANS HELPING WEST VIRGINIANS" — SEEN; H2 "Serving West Virginia" — SEEN; H2 "Practice Areas" — SEEN; H3 "Bankruptcy" — SEEN; H3 "Debt Collector Harassment" — SEEN; H3 "FDCPA Violations" — listing-only; H3 "Repossession" — listing-only; H3 "Lemon Law" — listing-only; H3 "Identity Theft" — listing-only; H3 "Fair Credit Reporting" — listing-only; H3 "Fair Debt Collection Practices Act" — listing-only; H3 "Telephone Consumer Protection Act" — listing-only; H2 "What Can We Help You With?" — SEEN; H2 "Speak With a Lawyer Today" — SEEN; H2 "Bankruptcy Attorney" — SEEN; H2 "How Does Bankruptcy Work?" — SEEN; H3 "Will Bankruptcy Stop My Wage Garnishment?" — SEEN/listing-only; H3 "What Assets Can I Keep If I File Bankruptcy?" — SEEN/listing-only; H3 "Can I File Bankruptcy More Than Once?" — SEEN/listing-only; H3 "Can I Keep My House If I File Bankruptcy?" — SEEN/listing-only; H3 "Does Bankruptcy Affect My Spouse?" — SEEN/listing-only; H2 "Notable Results" — SEEN; H3 "$45,000 Debt Collector Harassment Settlement" — SEEN; H3 "$5,000 Debt Collector Harassment Settlement" — SEEN; H3 "$10,500 Debt Collector Harassment Settlement" — SEEN; H3 "$22,000 Debt Collector Harassment Settlement" — SEEN; H2 "See Our Recent Blog Posts" — listing-only; H2 "Latest From Our Blog" — SEEN; H3 "What Is the West Virginia Consumer Credit and Protection Act?" — listing-only; H3 "Debt Collector Harassment: Unfair and Deceptive Conduct?" — listing-only; H3 "The Fair Debt Collection Practices Act's Debt Validation Requirement" — listing-only; H3 "What Are The Two Types Of Bankruptcy?" — listing-only; H2 "Speak with a Lawyer Today" (kemunculan kedua, footer CTA) — SEEN; H2 "Alder Systems Two" (footer) — listing-only.
- Produk/layanan unggulan, nama persis: "Bankruptcy", "Debt Collector Harassment", "FDCPA Violations", "Repossession", "Lemon Law", "Identity Theft", "Fair Credit Reporting", "Fair Debt Collection Practices Act", "Telephone Consumer Protection Act". Tidak ada harga untuk layanan apa pun; satu-satunya angka uang adalah empat jumlah settlement di atas, dan "Free Case Consultation" / "FREE CALL 24/7" ditampilkan sebagai gratis.
- NAMA testimoni saja (tidak ada teks testimoni yang dikutip): Donna Reeves; Sheral Manns.
- Detail kontak footer, string persis: "OAK HILL OFFICE", "417 Main St E", "Oak Hill, WV 25901", "304-574-2727", "SPEAK WITH A LAWYER", "HAVE A QUESTION?", "CALL US ANYTIME", "FOLLOW US", "Alder Systems Two ©2026", "Privacy Policy", "FAQ", "Disclaimer", "Law Firm Marketing By MeanPug Digital". Tidak ada alamat email yang terlihat di footer.
- Jumlah video dan iframe dari listing halaman: 0 video, 1 iframe (iframe reCAPTCHA di formulir konsultasi). Tombol "WATCH VIDEO" adalah tombol, bukan elemen video yang terhitung, dan tidak digunakan.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada yang jelas diamati — tidak ada video autoplay, gerakan carousel, atau elemen animasi yang terlihat berubah antar screenshot; header dan lencana reCAPTCHA fixed, bukan animasi.
- Kegagalan pemuatan / area kosong: di beranda, dua gambar blog sempat dilaporkan pending/incomplete pada satu langkah scroll, lalu kemudian terlihat decoded; selain itu gambar beranda dilaporkan decoded. Area footer "FOLLOW US" menampilkan heading tanpa ikon atau tautan sosial yang terlihat di listing atau screenshot. Keempat sub-halaman error (lihat §4) menampilkan layout header rusak pada kotak biru pucat dengan gambar logo hilang dan nomor telepon membungkus vertikal.

## §2 Struktur halaman
- `index.html` — beranda (header fixed navy gelap + hero + WEST VIRGINIANS HELPING WEST VIRGINIANS + Serving West Virginia + Practice Areas + What Can We Help You With? + Speak With a Lawyer Today + Bankruptcy Attorney + How Does Bankruptcy Work? + Notable Results + testimoni nama saja + Latest From Our Blog + footer CTA + footer).
- `pricing.html` — halaman critical-error WordPress (TIDAK ada H1 + "There has been a critical error on this website." + "Learn more about troubleshooting WordPress." + header rusak).
- `about.html` — halaman critical-error WordPress, identik dengan /pricing (TIDAK ada H1).
- `blog.html` — H1 "OUR BLOG" SEEN + post pertama "Benefits of Filing for Bankruptcy in West Virginia", "April 17, 2023", oleh "hamburgprod" (URL akhir /blog/).
- `contact.html` — halaman critical-error WordPress, identik dengan /pricing (TIDAK ada H1, tidak ada formulir kontak).
- `careers.html` — halaman critical-error WordPress, identik dengan /pricing (TIDAK ada H1, tidak ada konten careers).
- `style.css` — gaya (header navy gelap sticky; hero navy; panel video/iframe berlabel).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header navy gelap fixed dengan logo Alder Systems Two di kiri, navigasi "About Us", "Practice Areas", "Our Team", "Resources", "Free Case Consultation", ikon pencarian, dan di kanan "FREE CALL 24/7" di atas nomor telepon besar "304-574-2727". Di bawahnya foto hero perempuan profesional, dengan heading putih besar, copy pendukung, dan dua tombol "Free Case Consultation" dan "WATCH VIDEO" dengan tombol play. Video tidak diputar.
- H1: "BANKRUPTCY LAWYERS SERVING WEST VIRGINIA" — SEEN.
- Ringkasan: firma pengacara kebangkrutan dan debt-collection West Virginia yang menawarkan konsultasi gratis (lihat §1).
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Produk/layanan: lihat daftar lengkap di §1; tidak ada harga; empat jumlah settlement adalah hasil, BUKAN harga.
- Testimoni: nama saja — Donna Reeves, Sheral Manns (teks kutipan tidak terverifikasi).
- Footer: "OAK HILL OFFICE", "417 Main St E", "Oak Hill, WV 25901", "304-574-2727", "SPEAK WITH A LAWYER", "HAVE A QUESTION?", "CALL US ANYTIME", "FOLLOW US", "Alder Systems Two ©2026", "Privacy Policy", "FAQ", "Disclaimer", "Law Firm Marketing By MeanPug Digital"; tidak ada email.
- Varian setelah reload: tidak ada perubahan — hero, header, dan H1 yang sama, URL dan judul yang sama.

## §4 Sub-halaman
- /pricing: TIDAK ada H1 dan tidak ada konten pricing; bagian atas menampilkan header biru pucat yang rusak dan teks "There has been a critical error on this website." dengan tautan "Learn more about troubleshooting WordPress."
- /about: identik dengan /pricing — TIDAK ada H1, teks critical-error yang sama dan header rusak.
- /blog (/blog/): H1 "OUR BLOG" — SEEN; bagian atas juga menampilkan header gelap normal, baris pengantar yang diringkas sebagai ajakan membaca tentang kebangkrutan dan topik terkait, kotak pencarian, dan post pertama "Benefits of Filing for Bankruptcy in West Virginia", bertanggal "April 17, 2023", oleh "hamburgprod", dengan kategori termasuk "Bankruptcy", "Chapter 13 Bankruptcy", "Chapter 7 Bankruptcy" dan "Filing Bankruptcy".
- /contact: identik dengan halaman critical-error /pricing dan /about — TIDAK ada H1, tidak ada formulir kontak atau detail kontak di atas.
- /careers: identik dengan halaman critical-error — TIDAK ada H1 dan tidak ada konten careers di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (lihat §12). Iframe: 1 di listing (reCAPTCHA); 1 di HTML mentah (GTM noscript — lihat §12). Gambar: 168 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan atau animasi yang diamati di screenshot; header dan lencana reCAPTCHA fixed, bukan animasi. Tidak ada durasi yang dinyatakan.
- Loading: dua gambar blog sempat pending lalu decoded; selain itu gambar beranda decoded. Area footer "FOLLOW US" tanpa ikon/tautan sosial yang terlihat.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "AvenirNext" (sans) + "BlackerPro" (serif) + "Maax" (serif).
- Warna token: navy gelap header (rgb 42 50 73 / #2a3249); aksen emas (rgb 234 182 113 / #eab671); biru pucat header rusak.
- Elemen utama: `.hb-nav { position:sticky; transition:width 1s, top 1s, background .5s; z-index:40 }`; `.modal__overlay { position:fixed }`; `.hb-header { font-family:BlackerPro, serif }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): darken-animation 3s forwards; expand 1s .5s forwards; magnitude-1 6s linear infinite; magnitude-2 5s/7s linear infinite; magnitude-3 4s linear infinite; magnitude-4 3s linear infinite; mmfadeIn/mmfadeOut/mmslideIn/mmslideOut/mpzoomIn/mpzoomOut .3s cubic-bezier(0,0,.2,1) (mmfadeIn juga .3s cubic-bezier(.58,.85,.44,.97)); video-trigger-pulse 2s infinite; show-dynamic-menu .3s forwards; transition-current-menu .3s forwards; transition-previous-menu .3s .4s forwards. Keyframes: 20 (bounce, darken-animation, expand, magnitude-1 s.d. magnitude-4, mmfadeIn, mmfadeOut, mmslideIn, mmslideOut, mpzoomIn, mpzoomOut, ping, pulse, show-dynamic-menu, spin, transition-current-menu, transition-previous-menu, video-trigger-pulse).
- Transisi: fill .5s; margin-top .3s; opacity .3s, transform .5s .3s; width .3s; width 1s, top 1s, background .5s (.hb-nav).
- Easing tersering: cubic-bezier(.4,0,.2,1) ×30; linear ×14; cubic-bezier(0,0,.2,1) ×13.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header/nav sticky (.hb-nav) | tidak berlaku (position:sticky, terverifikasi di CSS; header fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Lencana reCAPTCHA fixed kanan bawah | tidak tercatat (fixed teramati di browser, tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Animasi darken-animation 3s forwards | 3 detik (animation:darken-animation 3s forwards, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 4 | Animasi expand 1s .5s forwards | 1 detik, delay 0,5 detik (animation:expand 1s .5s forwards, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Animasi magnitude 3s–7s linear infinite | 3–7 detik (magnitude-1 6s, magnitude-2 5s/7s, magnitude-3 4s, magnitude-4 3s, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Animasi modal mmfadeIn/mmslideIn/mpzoomIn .3s | 0,3 detik (animation:mmfadeIn .3s cubic-bezier(0,0,.2,1), terverifikasi di CSS) | cubic-bezier(0,0,.2,1) | Terverifikasi |
| 7 | Animasi video-trigger-pulse 2s infinite | 2 detik (animation:video-trigger-pulse 2s infinite, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 8 | 1 `<video>` di HTML mentah vs 0 di listing (video on demand, tombol WATCH VIDEO) | tidak berlaku (video on demand — preload none, controls, tidak autoplay, terverifikasi di HTML mentah) | tidak berlaku (tidak ada video autoplay) | Terverifikasi |
| 9 | 1 `<iframe>` di listing (reCAPTCHA) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (preload none, controls, 700×400 — video WATCH VIDEO). Iframe: 1 di listing (reCAPTCHA); 1 di HTML mentah (GTM noscript tersembunyi — lihat §12). Gambar: 168 `<img>` di HTML mentah.
- Area kosong: dua gambar blog sempat pending lalu decoded; footer "FOLLOW US" tanpa ikon/tautan sosial yang terlihat.

## §10 Testimoni
- Nama saja: Donna Reeves; Sheral Manns. Teks kutipan tidak terverifikasi dan tidak dikutip.

## §11 Harga
- Tidak ada harga untuk layanan apa pun; satu-satunya angka uang adalah empat jumlah settlement ("$45,000", "$5,000", "$10,500", "$22,000 Debt Collector Harassment Settlement") — hasil, BUKAN harga. "Free Case Consultation" / "FREE CALL 24/7" ditampilkan sebagai gratis.
- Literal "USD" ×10 di HTML mentah — semuanya konfigurasi mata uang Gravity Forms (`data-currency='USD'`, `"code":"USD"`), BUKAN teks yang terlihat; tidak dibangun.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 "Bankruptcy Lawyers Serving West Virginia" (Title Case), listing ×1 "BANKRUPTCY LAWYERS SERVING WEST VIRGINIA" (ALL-CAPS, SEEN) — teks sama, kapitalisasi berbeda; build mengikuti bentuk SEEN di browser.
- Raw vs browser — video: mentah 1, listing 0 — video mentah adalah `<video preload="none" width="700" height="400" controls="controls">` (video WATCH VIDEO, on demand, tidak diputar); build mengikuti listing (panel berlabel).
- Raw vs browser — iframe: mentah 1, listing 1 — iframe BERBEDA: mentah adalah iframe noscript Google Tag Manager tersembunyi (`googletagmanager.com/ns.html`), listing adalah iframe reCAPTCHA di formulir konsultasi; build mengikuti listing (panel reCAPTCHA).
- Raw vs browser — USD: mentah ×10 (konfigurasi Gravity Forms), tidak ada teks mata uang yang terlihat di browser.
- /pricing, /about, /contact dan /careers adalah halaman critical-error WordPress yang sama ("There has been a critical error on this website."), bukan konten pricing/about/contact/careers.
- Homepage dan /blog redirect ke versi www (https://aldersystemstwo.example).
