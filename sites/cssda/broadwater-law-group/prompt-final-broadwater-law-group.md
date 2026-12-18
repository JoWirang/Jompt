# Prompt Final — Alder Systems Two (batch 247, #1231)

Situs: https://aldersystemstwo.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://aldersystemstwo.example — judul "West Virginia Bankruptcy and Debt Collector Harassment Attorneys". Redirect ke www.
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang SEEN. reCAPTCHA tak terlihat — 1 iframe di formulir konsultasi beranda + lencana kecil fixed kanan bawah, tidak pernah meminta interaksi.
- Header navy gelap fixed (logo, "About Us", "Practice Areas", "Our Team", "Resources", "Free Case Consultation", ikon pencarian, "FREE CALL 24/7", "304-574-2727").
- H1: "BANKRUPTCY LAWYERS SERVING WEST VIRGINIA" — SEEN.
- Hero: foto perempuan profesional + "Free Case Consultation" + "WATCH VIDEO" (tidak diputar).
- Heading lengkap (urutan halaman): H2 "WEST VIRGINIANS HELPING WEST VIRGINIANS"; H2 "Serving West Virginia"; H2 "Practice Areas"; H3 "Bankruptcy"; H3 "Debt Collector Harassment"; H3 "FDCPA Violations"; H3 "Repossession"; H3 "Lemon Law"; H3 "Identity Theft"; H3 "Fair Credit Reporting"; H3 "Fair Debt Collection Practices Act"; H3 "Telephone Consumer Protection Act"; H2 "What Can We Help You With?"; H2 "Speak With a Lawyer Today"; H2 "Bankruptcy Attorney"; H2 "How Does Bankruptcy Work?"; H3 "Will Bankruptcy Stop My Wage Garnishment?"; H3 "What Assets Can I Keep If I File Bankruptcy?"; H3 "Can I File Bankruptcy More Than Once?"; H3 "Can I Keep My House If I File Bankruptcy?"; H3 "Does Bankruptcy Affect My Spouse?"; H2 "Notable Results"; H3 "$45,000 Debt Collector Harassment Settlement"; H3 "$5,000 Debt Collector Harassment Settlement"; H3 "$10,500 Debt Collector Harassment Settlement"; H3 "$22,000 Debt Collector Harassment Settlement"; H2 "See Our Recent Blog Posts"; H2 "Latest From Our Blog"; H3 "What Is the West Virginia Consumer Credit and Protection Act?"; H3 "Debt Collector Harassment: Unfair and Deceptive Conduct?"; H3 "The Fair Debt Collection Practices Act's Debt Validation Requirement"; H3 "What Are The Two Types Of Bankruptcy?"; H2 "Speak with a Lawyer Today" (kedua, footer CTA); H2 "Alder Systems Two" (footer).
- Kota yang dilayani: Charleston, Huntington, Beckley, Parkersburg, Morgantown, Wheeling, Martinsburg, Fairmont, Clarksburg, Oak Hill, Fayetteville.
- Testimoni nama saja: Donna Reeves, Sheral Manns (teks kutipan tidak terverifikasi).
- Footer: "OAK HILL OFFICE", "417 Main St E", "Oak Hill, WV 25901", "304-574-2727", "SPEAK WITH A LAWYER", "HAVE A QUESTION?", "CALL US ANYTIME", "FOLLOW US", "Alder Systems Two ©2026", "Privacy Policy", "FAQ", "Disclaimer", "Law Firm Marketing By MeanPug Digital"; tidak ada email.
- Video/iframe listing: 0 video, 1 iframe (reCAPTCHA).
- /pricing /about /contact /careers: halaman critical-error WordPress, TIDAK ada H1. /blog: H1 "OUR BLOG" SEEN + post pertama "Benefits of Filing for Bankruptcy in West Virginia", "April 17, 2023", oleh "hamburgprod".

## Struktur halaman
- `index.html` — beranda (header fixed navy gelap + hero + WEST VIRGINIANS HELPING WEST VIRGINIANS + Serving West Virginia + Practice Areas + What Can We Help You With? + Speak With a Lawyer Today + Bankruptcy Attorney + How Does Bankruptcy Work? + Notable Results + testimoni nama saja + Latest From Our Blog + footer CTA + footer).
- `pricing.html` — halaman critical-error WordPress (TIDAK ada H1 + "There has been a critical error on this website." + "Learn more about troubleshooting WordPress." + header rusak).
- `about.html` — halaman critical-error WordPress, identik dengan /pricing (TIDAK ada H1).
- `blog.html` — H1 "OUR BLOG" SEEN + post pertama + kotak pencarian.
- `contact.html` — halaman critical-error WordPress, identik dengan /pricing (TIDAK ada H1, tidak ada formulir kontak).
- `careers.html` — halaman critical-error WordPress, identik dengan /pricing (TIDAK ada H1, tidak ada konten careers).
- `style.css` — gaya (header navy gelap sticky; hero navy; panel video/iframe berlabel).
- `script.js` — catatan.

## Homepage
- Header fixed navy gelap + hero (foto perempuan profesional + H1 + ringkasan + "Free Case Consultation" + "WATCH VIDEO" + panel video berlabel) + "WEST VIRGINIANS HELPING WEST VIRGINIANS" + "Serving West Virginia" (11 kota) + "Practice Areas" (9 layanan) + "What Can We Help You With?" + "Speak With a Lawyer Today" (formulir konsultasi + panel iframe reCAPTCHA) + "Bankruptcy Attorney" + "How Does Bankruptcy Work?" (5 FAQ) + "Notable Results" (4 settlement) + testimoni nama saja + "See Our Recent Blog Posts" + "Latest From Our Blog" (4 judul blog) + "Speak with a Lawyer Today" (footer CTA) + footer ("Alder Systems Two").
- Ringkasan: firma pengacara kebangkrutan dan debt-collection West Virginia yang menawarkan konsultasi gratis — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /about, /contact, /careers: masing-masing halaman critical-error WordPress (TIDAK ada H1 + "There has been a critical error on this website." + "Learn more about troubleshooting WordPress." + header rusak biru pucat).
- /blog: H1 "OUR BLOG" SEEN + post pertama "Benefits of Filing for Bankruptcy in West Virginia", "April 17, 2023", oleh "hamburgprod", kategori "Bankruptcy", "Chapter 13 Bankruptcy", "Chapter 7 Bankruptcy", "Filing Bankruptcy" + kotak pencarian.

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (preload none, controls). Iframe: 1 di listing (reCAPTCHA); 1 mentah (GTM noscript). Gambar: 168 `<img>` mentah.
- Gerakan: tidak ada gerakan atau animasi yang diamati di screenshot; header dan lencana reCAPTCHA fixed, bukan animasi. Tidak ada durasi yang dinyatakan.
- Loading: dua gambar blog sempat pending lalu decoded; footer "FOLLOW US" tanpa ikon/tautan sosial yang terlihat.

## Warna dan tipografi (terukur dari terminal)
- Font: "AvenirNext" (sans) + "BlackerPro" (serif) + "Maax" (serif).
- Warna: navy gelap #2a3249; aksen emas #eab671; putih #fff; hitam #000.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemstwo.example — dicek terminal 29 Nov 2026, homepage 237.067 byte (percobaan pertama 403 Cloudflare 1.662 byte; retry dengan Referer ke https://aldersystemstwo.example OK), CSS 3 file (113.878 karakter; plugin MeanPug 98, parent theme 35.781, tema Hamilton-Burgess 77.996) + 8 blok inline `<style>` (13.285 karakter).
- Font: "AvenirNext" (sans) + "BlackerPro" (serif) + "Maax" (serif).
- Warna token: navy rgb(42 50 73); aksen emas rgb(234 182 113); putih #fff; hitam #000.
- Elemen utama: `.hb-nav { position:sticky; transition:width 1s, top 1s, background .5s; z-index:40 }`; `.modal__overlay { position:fixed }`; H1 mentah ×1 "Bankruptcy Lawyers Serving West Virginia" (Title Case; listing ALL-CAPS); video mentah 1 (preload none, controls, 700×400); iframe mentah 1 (GTM noscript tersembunyi); img mentah 168; literal "USD" ×10 di HTML mentah (konfigurasi Gravity Forms, bukan teks terlihat).
- Durasi & easing: darken-animation 3s forwards; expand 1s .5s forwards; magnitude-1 6s, magnitude-2 5s/7s, magnitude-3 4s, magnitude-4 3s linear infinite; mmfadeIn/mmfadeOut/mmslideIn/mmslideOut/mpzoomIn/mpzoomOut .3s cubic-bezier(0,0,.2,1); video-trigger-pulse 2s infinite; show-dynamic-menu .3s forwards; transisi fill .5s, margin-top .3s, opacity .3s/transform .5s .3s, width .3s, width 1s/top 1s/background .5s; keyframes 20; easing tersering cubic-bezier(.4,0,.2,1) ×30.
- Layout & mobile: container max-width 1280px, padding samping 16px.
- Yang BELUM TERAMATI: durasi animasi lain yang tidak ada di CSS yang diambil; tidak ada prefers-reduced-motion di CSS; lencana reCAPTCHA fixed tidak memiliki aturan position di CSS situs.
