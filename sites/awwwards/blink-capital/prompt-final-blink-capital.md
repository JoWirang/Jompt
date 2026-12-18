Bangun ulang website Stillwater Goods agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau “memperbaiki” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Stillwater Goods

- URL: https://stillwatergoods.example
- Jenis situs: Merchant bank / capital markets advisory (Toronto + Jeddah) — situs satu halaman
- Tanggal observasi: 27 Nov 2026 (04:00–04:04 +03), viewport desktop 1919×998; homepage dimuat, di-reload sekali, di-scroll dari atas ke bawah lalu kembali ke atas; kelima sub-path dibuka di tab terpisah dan di-retry sekali masing-masing — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stillwater Goods
- URL: https://stillwatergoods.example
- Jenis situs: Merchant bank / capital markets advisory — situs satu halaman
- Tanggal observasi: 27 Nov 2026 (04:00–04:04 +03), viewport desktop 1919×998

## §2. PETA SITUS

Situs satu halaman untuk keperluan ini. Kelima path /pricing, /about, /blog, /contact, /careers semuanya 404 polos yang sama (tanpa redirect).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu halaman panjang) |
| Pricing | /pricing | 404 polos (“ERROR: PAGE NOT FOUND”) |
| About | /about | 404 polos (identik) |
| Blog | /blog | 404 polos (identik) |
| Contact | /contact | 404 polos (identik) — detail contact dan form hanya ada sebagai section di homepage |
| Careers | /careers | 404 polos (identik) |

- Header: header putih sticky sepanjang waktu. Kiri: logo “Stillwater Goods” dengan mark mata/globe, “Blink” hitam tebal dan “Capital” lebih ringan. Kanan, dalam sans-serif huruf kapital kecil warna sage-green: SERVICES & EXPERTISE, TEAM, CLIENTS, TRANSACTIONS, EMERGING MARKETS NEWSLETTER, CONTACT. Tidak ada sign-in, search atau tombol menu yang terlihat di desktop.
- Nav TIDAK diklik — tujuan anchor tidak terverifikasi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama, header |
| Abu-abu pucat | #F4F4F2 | Latar section |
| Sage / hijau kalem | #8FA98F | Warna brand (tautan header, panel hero, aksen section) |
| Abu-abu gelap / hitam | #1A1A1A | Teks body dan heading |
| Hitam | #000000 | Tombol pill |

## §4. TIPOGRAFI

- Sans-serif bersih; heading putih tebal besar di atas hijau (hero), body text putih yang lebih kecil.
- Tautan header: sans-serif huruf kapital kecil warna sage-green.

## §5. LAYOUT UMUM

- Section satu kolom yang lebar dan lapang dengan grid dua/tiga kolom untuk tim, klien dan transaksi.
- Foto/gambar asli diganti panel berlabel (tanpa tag img).

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): header putih sticky → hero → Services → Team (“Capital Markets Experts”) → Clients (“Past and Current Clients”) → Highlighted Transactions → Case Study (ICG Silver & Gold) + widget TradingView → Emerging Markets – Saudi Arabia + newsletter “Saudi Market Monitor” → Contact / footer (“Get in Touch”).

## §7. PER SECTION

### Hero
- Foto full-width low-angle, “City from Below”, berupa gedung pencakar langit kaca dengan latar langit abu-abu pucat (panel berlabel). Panel sage/hijau kalem yang tembus pandang menutupi sekitar separuh kiri.
- Heading (H1): “Full-Service Capital Markets Advisory”. Copy: “Stillwater Goods is a globally connected merchant bank that partners with growth companies across North America and various emerging markets to enhance their ability to achieve their capital markets goals.”
- Teks hero fade-in/entrance: TIDAK terlihat di dua screenshot pertama setelah load dan reload (panel hijau kosong), terlihat saat kembali ke atas — durasi tidak tercatat.

### Services
- Heading “Services”, diikuti “Stillwater Goods develops and executes well-rounded capital markets strategies for public or private growth companies in industries such as metals and mining, industrials, technology, renewables, healthcare, biotech, consumer products, among other growth industries.”
- Lima sub-section: “North American Expertise”, “Global Capital Markets Advisory” (transaksi go-public di banyak bursa top Amerika Utara), “Corporate Development and Market Awareness” (pengenalan strategis dan peluang business-development), “Go-Public Execution and Project Management”, dan “M&A and Transaction Advisory” (pertumbuhan in-organik lintas sektor termasuk healthcare).

### Team — “Capital Markets Experts”
- Copy: tim membawa lebih dari 25 tahun pengalaman gabungan di pasar small-cap.
- Tiga profil potret (foto jadi panel berlabel), masing-masing dengan ikon LinkedIn: Steven Sirbovan, Founder & Principal, Toronto, Canada — spesialis small-cap dengan pengalaman lebih dari 14 tahun; Osama Khan, Partner, Toronto, Canada dan Jeddah, Saudi Arabia — karier lebih dari 8 tahun, termasuk dua tahun di Raymond James Canada; Ryan Bates, Partner, Toronto, Canada — aktif di pasar modal Kanada selama lima tahun terakhir, dengan pengalaman venture.

### Clients — “Past and Current Clients”
- Grid statis logo perusahaan, termasuk Plurilock, Volatus Aerospace, ICG Silver & Gold dan American Pacific Mining (diidentifikasi dari file logo/alt text); logo lain terlihat tetapi TIDAK terbaca namanya di screenshot — jangan karang nama.

### Highlighted Transactions
- Empat kartu transaksi/tombstone, masing-masing dengan logo dan deskripsi pendek:
  - Agustus 2024 — penutupan Volatus Aerospace Corp. dan Drone Delivery Canada Corp.; Blink memainkan peran integral di semua sisi, termasuk analisis deal dan LOI.
  - September 2026 — kesepakatan definitif Quantum eMotion Corp. dan Plurilock Security Inc.; Blink menasihati Plurilock; peran “Financial Advisor”; C$33.8M.
  - Oktober 2026 — akuisisi AISPECO oleh Volatus Aerospace Inc., perusahaan Lithuania; Blink bertindak sebagai Capital Markets Advisor; US$10.5M.
  - Agustus 2025 — penjualan bisnis CloudCodes Plurilock Security Inc. ke Scope Technologies; Blink bertindak sebagai Capital Markets Advisor; $1.78M (mata uang sebagaimana ditampilkan, tanpa kode).
- Angka-angka ini adalah NILAI TRANSAKSI, BUKAN harga layanan.

### Case Study — “Case Study” / “GO-PUBLIC & SPIN-OUT”
- “ICG Silver & Gold Ltd. (CSE: ICG)”. Ringkasan: dari nol menjadi explorer yang listed, funded dan discovering hanya dalam waktu lebih dari setahun.
- Statistik: “8 months — Formation to CSE listing”, “$6.2M — Raised since inception”, “+25% — Land package growth post-listing”, “New discovery — Announced Sept. 30, 2026”.
- “From Formation to Discovery” merangkum pembentukan Agustus 2025, spin-out dari American Pacific Mining Corp., ekspansi land package 25% dan penemuan baru.
- Timeline: AGUSTUS 2025 dibentuk; Q3 2025 mencari aset yang tepat dan mengumpulkan seed capital; OKTOBER 2025 menandatangani LOI dengan American Pacific Mining; DESEMBER 2025 menandatangani kesepakatan definitif untuk spin-out; AWAL 2026 menutup pre-public financing; 31 MARET 2026 listed di CSE dengan kode “ICG”, mengumpulkan $4.5M dalam go-public; 2026 menumbuhkan land package 25% dalam bulan-bulan pertama sebagai perusahaan publik; 30 SEPTEMBER 2026 mengumumkan penemuan baru.
- Di bawahnya, “ICG Share Price (CSE: ICG)” adalah widget TradingView (interval 2h, chart Area dipilih), berlabel “Market closed · Data is delayed”, “20 min delayed”; tidak ada harga live yang terbaca — menampilkan “∅ (∅%)” — dan garis chart tampak pada dasarnya datar di dekat bawah, dengan bar volume di bawah. Replika pakai panel chart statis berlabel, BUKAN widget live.

### Emerging Markets – Saudi Arabia / newsletter
- “Emerging Markets – Saudi Arabia” — copy (diringkas): Stillwater Goods percaya pada visi jangka panjang Kerajaan Arab Saudi sebagai hub pasar modal global.
- “Be the First to Know” — “Saudi Market Monitor” memberikan insight berbasis data tentang lanskap keuangan Arab Saudi, mencakup ekuitas, IPO, pergerakan mata uang dan arus modal lintas batas; “Published bi-weekly. Designed for a 5-minute read. Built to inform.”
- Embed Substack: nama newsletter yang sama, field Email dan tombol “Subscribe” (disabled sampai email dimasukkan), dengan tautan ke Terms of Use, Privacy Policy dan Information collection notice Substack — replika pakai form non-fungsional.

### Contact / footer — “Get in Touch”
- “Toronto, Canada” dengan hello@stillwatergoods.example, dan “Jeddah, Kingdom of Saudi Arabia” dengan hello@stillwatergoods.example, plus ikon LinkedIn.
- Form contact ditampilkan dengan First Name *, Last Name *, Email *, Phone, Message * dan tombol hitam “Send” (tidak diisi — replika non-fungsional).
- Footer: “© 2026 by Stillwater Goods Corp.” dan tautan “Back to top”.

### Halaman 404 polos (kelima path, identik)
- Halaman putih polos yang sama, judul “404 Error: Page Not Found”, dengan “ERROR: PAGE NOT FOUND”, “404” yang sangat besar, “This page isn’t available.” dan tombol pill hitam “Go to Homepage”. Tidak ada header situs, navigasi, logo, footer atau konten lain.

## §8. KOMPONEN & INTERAKSI

- Header putih sticky.
- Hero fade-in/entrance (durasi tidak tercatat).
- Widget TradingView interaktif di situs asli; di replika diganti panel chart statis berlabel.
- Form newsletter (Subscribe disabled sampai email dimasukkan) dan form contact (Send) non-fungsional di replika.
- Tautan nav, LinkedIn, kartu transaksi, kontrol chart, tombol “Go to Homepage”, dan tautan footer tidak diklik saat observasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero fade-in/entrance | Page load | Teks hero tidak terlihat di dua screenshot pertama setelah load dan reload (panel hijau kosong), terlihat saat kembali ke atas | 1200ms cubic-bezier(0.445,0.05,0.55,0.95) (motion-fadeIn) | Terverifikasi |
| 2 | Loader | Page load | TIDAK ADA loader yang terlihat; halaman muncul langsung | tidak tercatat | TIDAK ada |
| 3 | Video | Page load | TIDAK ADA video yang terlihat | 0 <video> di HTML mentah | TIDAK ada |
| 4 | Carousel | Page load | TIDAK ADA carousel; transaksi dan logo klien adalah grid statis | tidak tercatat | TIDAK ada |
| 5 | Widget TradingView | Page load | Widget interaktif “ICG Share Price”; tidak ada gerakan terlihat saat ditampilkan (market closed) | tidak tercatat | BELUM terverifikasi |
| 6 | Animasi scroll | Scroll | Konten hadir saat di-scroll; tidak ada efek scroll yang jelas yang ditiming atau diukur | 1200ms cubic-bezier(0.445,0.05,0.55,0.95) (motion-fadeIn, entrance saat scroll) | BELUM terverifikasi |
| 7 | Efek hover | Hover | Hover tidak dites saat observasi | 400ms ease (transisi warna tautan) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stillwatergoods.example (Wix) — dicek terminal 27 Nov 2026, homepage 680.062 byte, CSS 17 file, total 74.923 karakter (+ 27 blok <style> inline, 213.223 karakter; total CSS 288.170 karakter).
- Font: Avenir LT 35 Light + Helvetica + Noticia Text + Open Sans + Raleway; woff2 via static.parastorage.com.
- Warna token: sage rgb(114,140,105) (--color_15/42/43), panel overlay rgb(145,165,138), putih #fff.
- Prompt box / elemen utama: tidak ada prompt box; H1 "Full-Service Capital Markets Advisory" 35px (inline style), bold, letter-spacing 0.05em.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Entrance (Wix motion-fadeIn, data-motion-enter) | 1200ms | cubic-bezier(0.445,0.05,0.55,0.95) | CSS animation motion-fadeIn 1200ms 1ms cubic-bezier(0.445,0.05,0.55,0.95) backwards |
  | Hover tautan | 400ms | ease | CSS transition var(--trans, color .4s ease 0s) |
  | Transisi umum | 200ms | ease-in / ease | CSS transition all .2s / all .2s ease-in |
  | Page transition (OutIn) | 350ms | cubic-bezier(.22,1,.36,1) / cubic-bezier(.64,0,.78,0) | CSS animation out-in-old/new .35s |
  | Slide | 600ms | cubic-bezier(.83,0,.17,1) | CSS animation slide-horizontal/vertical-new/old .6s |
  | Spinner | 1s | linear infinite | CSS animation irnogM 1s linear infinite |
- Layout & mobile: H1 35px; Wix responsif (tanpa breakpoint px di CSS yang terambil); prefers-reduced-motion ada (42 hitungan).
- Yang BELUM TERAMATI: widget TradingView adalah iframe/JS — tidak ada durasi di CSS; TIDAK ADA loader; 0 <video> di HTML mentah; --transition-duration default 0ms (di-override per komponen).
## §9. ALUR

- Tidak ada form yang diisi atau dikirim saat observasi (baik Subscribe newsletter maupun Send contact). Tidak ada checkout.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA harga layanan. TIDAK ADA loader, video, carousel, atau dialog cookie. TIDAK ADA halaman pricing, about, blog, contact, atau careers yang sebenarnya (kelima path itu 404 polos).

## §12. YANG BELUM PASTI

- Daftar logo klien yang persis di luar empat nama (Plurilock, Volatus Aerospace, ICG Silver & Gold, American Pacific Mining) TIDAK terverifikasi — logo lain tidak terbaca namanya di screenshot; jangan karang nama.
- Wording lengkap paragraf panjang layanan/tim/transaksi diringkas, bukan dikutip penuh.
- Tujuan nav header (SERVICES & EXPERTISE / TEAM / CLIENTS / TRANSACTIONS / EMERGING MARKETS NEWSLETTER / CONTACT) TIDAK terverifikasi (tidak diklik — jangan karang anchor-nya).
- Perilaku di balik tautan yang tidak diklik tidak terverifikasi.
