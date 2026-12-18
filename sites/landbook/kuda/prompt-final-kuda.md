Bangun ulang website HarborVault East agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — HarborVault East

- URL: https://harborvaulteast.example (redirect ke https://harborvaulteast.example)
- Jenis situs: Bank digital Nigeria
- Tanggal observasi: 27 Nov 2026 (04:31–04:34 UTC / 07:31–07:34 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah (subpage tidak discroll) — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: HarborVault East
- URL: https://harborvaulteast.example (redirect ke https://harborvaulteast.example)
- Jenis situs: Bank digital Nigeria (HarborVault East Microfinance Bank Limited)
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (04:31–04:34 UTC), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (redirect ke harborvaulteast.example) |
| Pricing | /pricing | REDIRECT ke homepage — TIDAK ADA halaman pricing, TIDAK ADA 404 |
| About | /about | Termuat, tanpa redirect, tanpa 404 |
| Blog | /blog | Termuat, tanpa redirect, tanpa 404 |
| Contact | /contact | Termuat, tanpa redirect, tanpa 404 |
| Careers | /careers | Termuat, tanpa redirect, tanpa 404 |

- TIDAK ADA halaman 404 yang ditemui di path mana pun — JANGAN bangun halaman 404.
- /pricing redirect ke homepage: replika TIDAK membangun pricing.html; tautan Pricing (bila ada) mengarah ke homepage + catatan di §12.

## §3. DESAIN GLOBAL

- Latar krem/off-white (#FBF7F0 perkiraan), ungu gelap (#40196D perkiraan) untuk tombol dan panel Premium/Overdraft, ungu muda/lilac (#EFE6F7 perkiraan) untuk tombol dan dialog cookie, section SWITCH mint/teal (#BFE3D0 perkiraan), kartu Pay Bills beige (#F5EFE3 perkiraan).
- Tipografi sans-serif tebal untuk headline, huruf kapital besar.
- Header + banner atas sticky/fixed.

## §4. HEADER / BANNER ATAS (HOMEPAGE)

- Banner atas (hadir di atas setiap halaman yang diamati): "Spend+Save now pays 9% yearly interest to Premium users! Learn more here" — "here" tautan — tombol close "×" di kanan (replika tampilkan banner + tombol close non-fungsional + catatan).
- Header, kiri ke kanan: logo/tautan "HarborVault East MICROFINANCE BANK"; toggle "Personal" / "Business" (Personal terpilih, pill beige — TIDAK diklik); kanan: "Help", "Sign in", tombol ungu gelap "Join HarborVault East".
- Header sticky/fixed: banner atas + header tetap terlihat di atas viewport di semua posisi scroll, termasuk di paling bawah homepage, dan menutupi sebagian konten (mis. heading "PAY BILLS WITH LESS STRESS" lewat sebagian di belakang header).

## §5. HOMEPAGE

### Hero
- H1: "The digital bank built for Nigerians". H2: "MORE FROM YOUR MONEY, MORE FOR YOUR LIFE". Subheadline: "Send money fast, spend with confidence, and save automatically with HarborVault East." Tombol: "Download HarborVault East" (ungu muda). Tombol "Video controls" tercantum di teks halaman, di kanan hero (TIDAK diklik).
- Di bawah teks ada video full-width. Scene berubah antar observasi: jalan pasar ramai dengan orang berjalan (motion blur), lalu pantai dengan anak laki-laki berlari ke laut, lalu langit pucat dengan puncak kepala seseorang di bawah frame — video bermain/berganti scene (suara TIDAK diperiksa; durasi TIDAK ditiming). Replika pakai panel berlabel + animasi CSS yang mengganti deskripsi scene + catatan. Segera setelah reload, area video sempat kosong krem dalam dua capture berturut-turut (catatan loading, bukan klaim logo absen).

### Section berurutan (homepage)
1. Ticker/marquee berulang, 4 item: "Rated 4.8 stars on the App Store", "Over 8 million customers", "Rated 4.5 stars on Google Play", "Awarded ‘Inclusive Financial Product’ 2024 by the CBN".
2. "Join over" / "8 MILLION CUSTOMERS" — "Fully licensed by the CBN" (logo CBN) dan "Deposits insured by" (logo NDIC). Foto-foto orang di sudut (pria berbaju kuning di bus, wanita dengan laptop, wanita berhijab membaca di rumput, pemain padel/tenis, pria menelepon) bergerak masuk/keluar di tepi saat scroll — gerakan scroll-linked teramati (replika pakai panel berlabel + catatan).
3. "SEND" — "Send money fast, schedule payments, and get 25 free transfers every month." Tautan: "Send money". Navigasi slider 3 dot ("Go to slide-0", "Go to slide-1", "Go to slide-2"). Slide 1 (SEND): ponsel dengan transfer "Boluwatife Johnson", "HarborVault East", "₦10,000.00", "Done", "View receipt". Slide 2 (SPEND): ponsel dengan kartu HarborVault East + item "Block Card", "Manage Card", "Card FAQs", tombol "Pay with card" sebagian terlihat; dot 2 aktif (cincin ungu). Slide 3 TIDAK tertangkap jelas — kontennya TIDAK terverifikasi, JANGAN dikarang (replika tampilkan panel catatan untuk slide 3).
4. "UNLOCK REWARDS WITH HarborVault East PREMIUM" — tautan "Explore Premium". Tiga poin: "Earn cashback on bills, and access exclusive rewards", "Get higher savings rates, budgeting, and more features", "Enjoy discounts and perks from popular brands". Tiga kartu ungu di bawah: (a) notifikasi cashback "You Earned Cashback! We added ₦250 to your account - tap here to check. 💜" + notifikasi ₦150 dan ₦100 (bertumpuk, sebagian tertutup); (b) busur/skala kuning 0–250 dengan "73 Coins earned this month" (angka 73 sempat tertutup banner cookie di satu tampilan); (c) kupon "Chowdeck 1 month free Valid until 16 JUN", "iFitness Gym 20% off Valid until 11 MAY", kupon "Bolt" "50% off" (sebagian terlihat).
5. Section horizontal 3 panel (panel bergerak horizontal saat scroll ke bawah; teks halaman menyebut grup 1, 2 dan 3 dari 3): (1) "Spend above your balance with HarborVault East’s Overdraft" — tautan "Explore Overdrafts"; kartu "Your Overdraft Limit" dengan slider; angka limit berubah antar capture saat scroll: "₦112,000.00" lalu "₦169,000.00"; ponsel di foto menunjukkan "₦185,300.00" (replika tampilkan angka awal + animasi scroll ke angka kedua + catatan nilai akhir TIDAK terverifikasi). (2) Investasi: "Invest to grow your wealth without the complicated jargon"; ponsel menunjukkan "Uber $56.58", "1D" dan grafik garis ungu. (3) "Get insights to make better money decisions" — tautan "Upgrade to Premium ›"; kartu budgeting: "Shopping ₦25,000.00 left of ₦100,000.00", "Entertainment ₦80,000.00 left of ₦100,000.00", "Health ₦50,000.00 left of ₦100,000.00" di capture pertama dan "₦86,000.00" di capture berikutnya, "Groceries ₦65,000.00 left of ₦100,000.00" di capture pertama dan "₦100,000.00" di capture berikutnya (replika tampilkan nilai capture pertama + animasi scroll ke nilai kedua + catatan nilai akhir TIDAK terverifikasi).
6. "PAY BILLS WITH LESS STRESS" — tautan "Explore Products and Services". Tiga kartu beige: "Airtime — Buy airtime and internet data from any Nigerian mobile network." (logo: Airtel, MTN, 9mobile, Glo); "Electricity — Recharge your prepaid meter instantly from all major electricity companies." (AEDC NG, BEDC NG, EEDC NG, EKEDC NG — disorot ungu dengan centang, IBEDC NG); "Gift Cards — Buy gift cards to pay subscriptions and shop around the world." (Spotify, Apple, Google Play, Amazon, ASOS, PlayStation). Setiap kartu ada panah di kanan atas.
7. "SWITCH TO MORE REWARDING BANKING" — latar mint/teal, teks putih, tombol "Switch to HarborVault East" (sebagian terlihat di satu capture) + tabel perbandingan HarborVault East vs "Other banks": Alerts — "Free instant notifications" vs "Charge for SMS alerts"; Annual savings rates — "Up to 16%" vs "Up to 5%"; Bill payment fees — "Free" vs "Up to ₦100 per bill"; Card delivery — "Yes" vs "Not always"; Card maintenance fees — "Free" vs "Up to ₦50 per quarter"; Instant reversals — "Yes" vs "No"; Maintenance fees — "No" vs "Yes"; Transfer fees — "25 free transfers every month" vs "Up to ₦50 plus VAT".
8. "DOWNLOAD THE APP" — "Join the millions of people who use HarborVault East to spend, save, borrow, and get more from their money every day". Badge/tautan: "Download on Google Play" dan "Download on App Play" (label kedua tertulis "App Play" di teks halaman, meski artwork badge-nya App Store — tulis apa adanya + catatan). Ilustrasi: pohon palem gaya krayon biru dan oranye + kotak besar ungu gelap membulat dengan "HarborVault East" ungu muda dalam susunan 2 × 2 + tangan-tangan terangkat di sekelilingnya (replika pakai panel berlabel). Di satu posisi scroll, area di atas section ini sempat kosong krem dan sebuah gambar (1412 × 1412) dilaporkan pending/loading; ilustrasi terlihat di capture berikutnya (catatan loading).
9. Footer (lihat §10).

### Gerakan
- Splash loader ungu gelap "HarborVault East" saat load pertama (durasi TIDAK ditiming).
- Scene video hero berubah antar capture.
- Foto section pelanggan bergerak di tepi saat scroll; section 3 panel bergerak horizontal saat scroll.
- Angka Overdraft Limit dan angka budgeting berubah antar capture saat scroll (nilai akhir TIDAK terverifikasi).

## §6. ABOUT (about.html — dari /about)

- Judul: "About HarborVault East Bank: Our Story and Mission | HarborVault East". H1: "About HarborVault East Bank". H2: "TO MAKE BANKING MORE ACCESSIBLE, AFFORDABLE, AND REWARDING". Foto tangan memegang alat pembayaran kartu yang menunjukkan "₦185,300.00" (panel berlabel).
- "WHAT WE’RE BUILDING": Accessible services — "Personal and business accounts, and credit you can access on your phone."; Affordable products — "Free transfers, low or no fees, fair pricing, and interest rates that help you grow."; Rewarding banking — "Banking that actually rewards you – with better rates, discounts, and perks."
- "WHERE TO FIND US": "HarborVault East is a digital-first bank, allowing you to open an account in 10 minutes or less using our mobile" — kalimat terpotong di teks halaman (tampilkan apa adanya + catatan terpotong). Alamat Lagos dan Abuja + tautan "Open in Maps".
- "Our people": "HarborVault East is a Tribe of talented, hardworking people who want to build the best bank in the world." + "Join our team", "Our press", "Our thoughts" (konten di baliknya TIDAK terverifikasi — tampilkan label saja + catatan).
- "LEADERSHIP TEAM": Founder, Non-Executive Director — Babatunde Ogundeyi; Founder, Managing Director — Mutairu Mustapha; Chief Financial Officer — Precious Iluku; grup keempat tercantum tanpa nama di teks halaman (JANGAN karang nama — tampilkan catatan).
- "BOARD OF DIRECTORS": "The board makes sure HarborVault East is run safely, legally, and in customers’ long‑term interests." — Don Okhuofu, Chairman, Non-Executive Director; Mutairu Mustapha, Managing Director; Deborah Nicol-Omeruah, Non-Executive Director; Dr Ola Brown, Independent Non-Executive Director; Babatunde Ogundeyi, Non-Executive Director; Adetomilola Majekodunmi, Non-Executive Director; Ehia Erhaboh, Independent Non-Executive Director; masing-masing dengan tautan LinkedIn.
- Lalu "DOWNLOAD THE APP" + footer yang sama. Dialog cookie hadir.

## §7. BLOG (blog.html — dari /blog)

- Judul: "HarborVault East Blog | Money Tips & Finance News in Nigeria". H1: "BLOG". Subheadline: "Follow our train of thought, get fresh updates and dive into eye-opening money guides." Kategori: "Recent", "Business", "Company News", "Personal", "Product Updates"; kotak pencarian "Search Keyword" + tombol "Search" (non-fungsional).
- Artikel (judul + tanggal, sesuai teks halaman): "Nov 26th, 2026 Most Popular Gift Cards In Nigeria"; "Nov 20th, 2026 How To Recharge Your Prepaid Meter in Nigeria (2026 Updated)"; "Nov 18th, 2026 The Ultimate Detty December Budgeting Guide"; "Nov 18th, 2026 Black Friday 2026 in Nigeria: Best Deals & How to Shop Smart"; "Nov 18th, 2026 How To Check Your Bank Verification Number (BVN) In 2026: *565*0# Code For All Networks"; "Nov 10th, 2026 How To Change Your Name, Date Of Birth Or Phone Number On Your NIN"; "Nov 3rd, 2026 Inside The Food Village At Moonshot 2026"; "Oct 27th, 2026 Lagos Finds: What A Day At Cafe Blu Looks Like"; "Oct 22nd, 2026 How To Make Money Online In Nigeria In 2026 (Real Ways That Work)"; "Oct 22nd, 2026 How To Get Your Tax Identification Number (TIN) In Nigeria In 2026"; "Oct 15th, 2026 Spend+Save now pays you 9% annual interest"; "Oct 14th, 2026 How To Check Your NIN In Nigeria".
- Paginasi: 1, 2, 3, …, 12. Tiga kartu artikel pertama tampil sebagai persegi beige kosong dengan gambar pending/loading saat capture (replika pakai panel berlabel + catatan). Dialog cookie hadir.

## §8. CONTACT (contact.html — dari /contact)

- Judul: "HarborVault East Customer Care: Contact HarborVault East Support in the App | HarborVault East". H1: "CONTACT US". Subheadline: "Everything you need is in the app, but if you ever need help (or you just want to chat), we’ve got you."
- Teks: "Use our Self Help service, contact us by email or by phone, or visit us in one of our branches:" — "Self Help" (harborvaulteast.example), "Email" (hello@harborvaulteast.example), "Call" (0700022555832), "Visit us" (1-11 Commercial Avenue, Yaba, Lagos, Nigeria; St. James House, 167 Adetokunbo Ademola Crescent Wuse 2, Abuja, Nigeria).
- TIDAK ADA form kontak di teks halaman — JANGAN bangun form. Lalu "DOWNLOAD THE APP" + footer yang sama. Dialog cookie hadir.

## §9. CAREERS (careers.html — dari /careers)

- Judul: "HarborVault East Careers and Jobs | Support, DevOps, Mobile Dev". H1: "HarborVault East Careers and Jobs". H2: "JOIN OUR TEAM". Subheadline: "Help us build the best bank in the world". Tombol: "View our job openings" (tujuan TIDAK terverifikasi — tautan non-fungsional + catatan).
- "OUR VALUES": Break boundaries; Do better everyday; Carry everyone along; Share the love — deskripsi masing-masing terpotong di teks halaman (tampilkan nama saja + catatan).
- Kutipan dari "Babs Ogundeyi, Founder & Co-CEO" dan "Musty Mustapha, Co-Founder & MD Nigeria" — teks kutipan terpotong (tampilkan nama + catatan).
- "BENEFITS": "Beyond a competitive salary, we offer perks and resources to help our team thrive." — Life insurance, Paid annual leave, Career development, Hybrid work model, Learning and development, Birthday off work, Growth, Mental Health & Well being Leave, More.
- "OUR TECH STACK": 10 item, hanya tercantum sebagai grup bernomor 1–10 di teks halaman, nama TIDAK diberikan (tampilkan "1–10 (nama tidak terverifikasi)" + catatan, JANGAN karang nama teknologi).
- Statistik: "50% Female QA Engineers", "48% Female Staff members", "9+ Nationalities", dengan teks DEI terpotong + disebut Stevie Award for Great Employers.
- "OUR AWARDS": "HarborVault East MFB Wins The 2024 ‘Inclusive Financial Product’ Award", "HarborVault East wins Excellence in Digital Banking Award at 2023 AFTSS Awards", "HarborVault East wins Innovative Bank of the Year at GAGE Awards", masing-masing dengan tautan "See award" (tujuan TIDAK terverifikasi).
- Testimoni dari "Scott Hirst" dan "Uyi Oriaghan" (teks terpotong — tampilkan nama + catatan).
- "RECRUITMENT FAQS" (pertanyaan tertutup, jawaban TIDAK terverifikasi — tampilkan pertanyaan saja + catatan): "What’s the best way to apply for a position at HarborVault East?", "Can I apply by email?", "Do you offer entry-level positions?", "Where are HarborVault East’s offices located?", "Are you able to sponsor visas?", "I’m a recruiter, can we work together?", "Does HarborVault East foster Diversity, Equity & Inclusion?"
- Lalu "DOWNLOAD THE APP" + footer yang sama. Dialog cookie hadir.

## §10. FOOTER (HOMEPAGE)

- Kolom: "Personal Banking" (Explore Personal, Loan App, Investments, HarborVault East Card, HarborVault East Premium, Savings, Transfers); "Business Banking" (Explore Business, POS Machine, Business API, HarborVault East Payroll, Merchant Suite, Team Banking, Business Registration); "Help" (Contact Us, FAQs, Help Center, Scam Awareness, Security, Self Help); "Company" (About Us, Blog, Careers, Press); "Transparency" (Cookie Policy, Disclaimers, Integrated Management System Policy, Privacy Policy, Terms & Conditions, Vulnerability Disclosure Policy, Whistleblowing Policy); "Social Media" (Facebook, Instagram, LinkedIn, Medium, Twitter, YouTube); "Email Us" — "hello@harborvaulteast.example"; "Visit Us" — "Abuja — St. James House, 167 Adetokunbo Ademola Crescent, Wuse 2, Abuja" dan "Lagos — 1-11 Commercial Avenue, Yaba, Lagos".
- Paling bawah: wordmark raksasa "HarborVault East" ungu gelap di latar lilac pucat, lalu baris legal: "HarborVault East Microfinance Bank Limited is incorporated in Nigeria (RC No: 796975) and is licensed by the Central Bank of Nigeria as a microfinance bank. Your deposits are insured by the Nigeria Deposit Insurance Corporation. Our registered office address is 1-11 Commercial Avenue, Yaba, Lagos, Nigeria."
- TIDAK ADA baris copyright ("©" dan tahun) yang terlihat di teks halaman maupun screenshot — JANGAN tambah baris copyright.

## §11. DIALOG COOKIE

- Hadir di homepage dan kelima subpage, menempel di tengah bawah sepanjang scroll. Kartu putih, teks: "By using this website you agree to our cookie policy." — "cookie policy" tautan — tombol ungu muda "Dismiss" (replika tampilkan dialog + tombol Dismiss yang menyembunyikan dialog + catatan tombol TIDAK diklik saat observasi).
- Dialog sempat menutupi baris legal footer, sebagian kartu Premium tengah, dan sebagian baris email halaman Contact.

## §12. CATATAN & ANOMALI

- /pricing redirect ke homepage — TIDAK ADA halaman pricing dan TIDAK ADA 404 di path mana pun; replika TIDAK membangun pricing.html dan TIDAK membangun 404.html.
- Angka Overdraft Limit dan angka budgeting berubah saat scroll — replika tampilkan nilai capture pertama + animasi ke nilai capture kedua + catatan nilai akhir TIDAK terverifikasi.
- Slide 3 slider SEND/SPEND (SAVE) TIDAK tertangkap jelas — kontennya TIDAK terverifikasi, JANGAN dikarang; replika tampilkan panel catatan.
- Label badge kedua tertulis "App Play" di teks halaman (artwork-nya App Store) — tulis apa adanya.
- Nama teknologi "OUR TECH STACK" (10 item) dan anggota keempat Leadership Team TIDAK terverifikasi — JANGAN karang.
- Beberapa kalimat terpotong di teks halaman browser (WHERE TO FIND US, nilai/quote/testimoni Careers, baris legal footer di listing homepage) — tampilkan apa adanya + catatan.
- Subpage dibuka tapi tidak discroll — section di bawah layar pertama hanya dari teks halaman, bukan screenshot.
- Suara video hero TIDAK diperiksa. Durasi animasi TIDAK ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Splash loader ungu gelap "HarborVault East" saat load pertama | Load | Layar penuh ungu gelap dengan huruf HarborVault East sangat besar, lalu homepage tampil | 0.8s (letterUp, forwards — huruf logo hero) | Terverifikasi |
| 2 | Video hero berganti scene (pasar, pantai, langit pucat) | Otomatis | Scene video berubah antar capture | autoplay + muted + loop + playsInline terverifikasi (WEBSITE-BANNER-VARIANT-2.mp4) | Terverifikasi |
| 3 | Ticker/marquee 4 item berulang | Otomatis | Item rating dan pelanggan berulang | Tidak ditiming | Terverifikasi |
| 4 | Foto-foto section pelanggan bergerak masuk/keluar di tepi saat scroll | Scroll | Foto di sudut bergerak mengikuti scroll | Tidak ditiming | Terverifikasi |
| 5 | Slider SEND/SPEND berganti slide | Klik dot | Dot 2 aktif (SPEND) pada satu capture; perpindahan slide tidak teramati | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Section horizontal 3 panel bergerak horizontal saat scroll | Scroll | Panel Overdraft/Investasi/Insights bergeser horizontal | Tidak ditiming | Terverifikasi |
| 7 | Angka Overdraft Limit berubah saat scroll (₦112.000,00 → ₦169.000,00) | Scroll | Angka limit berubah antar capture | Tidak ditiming | Terverifikasi |
| 8 | Angka budgeting "left of" berubah saat scroll | Scroll | Health ₦50.000,00 → ₦86.000,00; Groceries ₦65.000,00 → ₦100.000,00 | Tidak ditiming | Terverifikasi |
| 9 | Dialog cookie muncul dan menempel di bawah | Load | Kartu putih di tengah bawah, menutupi sebagian konten | Tidak ada | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 1 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborvaulteast.example — dicek terminal 27 Nov 2026, homepage 254.130 byte, CSS 0 file eksternal (seluruh CSS di 14 blok <style> inline, total 54.021 karakter; Tailwind v4.3.0).
- Font: Modena (display) + Suisse Intl (body). File woff2: KUDAModena-Bold.woff2, KUDAModena-Heavy.woff2, SuisseIntl-Regular.woff2, SuisseIntl-Semibold.woff2.
- Warna token: latar cream #fcf7f2, ungu gelap #40196d, teks #1b161d, abu-abu #827d76, ungu muda #cc77e9, beige #eee7dd.
- Prompt box / elemen utama: tidak ada form prompt; elemen utama hero adalah video + logo SVG "HarborVault East". Logo hero: huruf SVG beranimasi saat `.is-animating-logo`.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Huruf logo hero (loader splash "HarborVault East") | 0.8s | forwards (letterUp) | inline CSS `.wp-block-acf-landing-hero.is-animating-logo .wp-block-acf-landing-hero__logo-svg-letter` |
| Transisi default (Tailwind) | 0.15s | cubic-bezier(.4,0,.2,1) | inline CSS `var(--default-transition-duration,.15s)` |
| Transisi umum | 0.3s / 0.5s / 0.8s | ease / cubic-bezier(.4,0,.2,1) | inline CSS (transition-duration .3s 6x, .5s 3x, .8s 3x) |
| Video hero | autoplay + muted + loop + playsInline terverifikasi | — | HTML mentah `<video src=".../WEBSITE-BANNER-VARIANT-2.mp4">` |
| Video slider SEND / SPEND / SAVE | autoplay + muted + playsInline terverifikasi | — | HTML mentah (SEND-corrected.mp4, SPEND-corrected.mp4, save-NOV-2026.mp4) |
| Video slider fitur (3 video) | muted + loop + playsInline, tanpa autoplay | — | HTML mentah (credit-update.mp4, Investment-stocks.mp4, Spend-category-budget-and-insights.mp4) |
- Layout & mobile: H1 `<h1 class="wp-block-acf-landing-hero__label title-h5">` — ukuran font tidak tercatat di CSS yang terambil; marquee max-width 1920px; grid 1 kolom HP / 2 kolom / 3 kolom desktop; breakpoint min-width 768 / 1024 / 1680 / 1920px; `prefers-reduced-motion` tidak ada.
- Yang BELUM TERAMATI: durasi ticker/marquee (Splide, interval di JS — tidak ada di CSS/HTML); durasi perpindahan slide slider SEND/SPEND (Splide, JS); durasi gerakan foto scroll-linked, panel horizontal, dan perubahan angka Overdraft/budgeting (semua digerakkan JS, tanpa durasi di CSS); durasi tampil dialog cookie (`.c-cookie-banner` mulai opacity 0, ditampilkan JS — tanpa transisi di CSS).
- Temuan: 7 elemen `<video>` di HTML mentah — video hero autoplay terverifikasi (konsisten dengan observasi browser yang mencatat scene video berubah); ketiga video slider SEND/SPEND/SAVE autoplay terverifikasi.
