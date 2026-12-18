# Spesifikasi Replika — Metrik Systems (#128)

- Situs: https://metriksystems.example (Lapa #128, Software AI manajemen limbah)
- Jenis situs: Company profile / landing page SaaS (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026, 09:23–09:27 UTC (12:23–12:27 +03) — observasi visual live desktop
- Tanggal penerapan: 26 November 2026
- Catatan: semua nilai hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Metrik Systems
- URL: https://metriksystems.example
- Jenis situs: Company profile / landing page SaaS (banyak halaman)
- Judul homepage: "AI Waste Management Software for Cost Savings | Metrik Systems"
- Produk: software AI manajemen limbah — "asset managers for your waste": mengaudit tempat sampah dan invoice untuk menemukan penghematan, overcharge, dan material daur ulang.

## 2. PETA SITUS

- Banyak halaman. Halaman utama yang ditiru: homepage (/), Pricing (/pricing), About (/about), Contact (/contact), dan halaman 404 custom (not-found.html, dipakai untuk /blog dan /careers).
- Hierarki / cara mencapai tiap halaman:
  - Homepage — / — dari logo dan tombol "Back to the home" di halaman 404.
  - Pricing — /pricing — dari nav header "Pricing" dan kolom footer "ABOUT US — Pricing".
  - About — /about — dari nav header "About" dan kolom footer "ABOUT US — About".
  - Contact — /contact — dari kolom footer "PLUS — Contact".
  - /blog — 404 custom (tidak di-redirect); "Blog" tidak ada di nav header maupun footer.
  - /careers — 404 custom yang sama seperti /blog; "Careers" tidak ada di nav header maupun footer.
- Halaman di balik login: tombol header "Login" tidak diklik saat observasi; isi di balik login tidak terverifikasi dan tidak direplikasi.
- Link footer yang tidak dibuka/diverifikasi: "Terms and conditions" dan LinkedIn (footer "RESOURCES — Linkedin").

## 3. PALET WARNA

- Latar utama: putih (#FFFFFF, perkiraan visual).
- Teks utama: hitam / abu-abu sangat gelap (#111111, perkiraan visual).
- Teks sekunder: abu-abu (#666666, perkiraan visual).
- Aksen: merah — tombol "Login", tombol submit panah newsletter, aksen CTA (perkiraan visual #E63329).
- Garis/pemisah: abu-abu terang (#E5E5E5, perkiraan visual).
- Panel gambar/pengganti: abu-abu terang (#F2F2F2, perkiraan visual).
- Tombol "Book a demo call": outline putus-putus (dashed) gelap di atas putih.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, bold, huruf kapital besar untuk H1 dan judul section (teramati).
- Font isi: sans-serif regular untuk paragraf dan daftar.
- Font label/mono: tidak tercatat ada font mono yang berbeda; label kecil (mis. "FREE 30 DAYS TRIAL", "SCROLL DOWN TO DISCOVER") tampil huruf kapital, ukuran kecil.
- Alignment: hero rata kiri (teramati); judul section huruf kapital, rata kiri (teramati).
- Berat font: H1 dan judul section bold (teramati); isi regular. Berat persis tidak tercatat dari stylesheet.

## 5. LAYOUT UMUM

- Container konten dengan padding sisi; section ditumpuk vertikal dari atas ke bawah.
- Header satu baris, sticky (tetap di atas saat scroll).
- Jarak antar-section besar; garis pemisah tipis antar kelompok section (teramati).
- Radius sudut: kecil / nyaris 0 pada tombol dan kartu (teramati); tidak ada kartu sangat membulat yang teramati.
- Bayangan: tidak ada bayangan besar yang teramati; kartu tampil datar dengan garis tepi tipis.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)
1. Header (sticky)
2. Hero — "Trash is cash"
3. "THEY TRUST US" — strip logo klien (gambar)
4. "HOW Metrik Systems HELPS YOU TURN TRASH INTO CASH." — chip audiens + frasa benefit + gambar dashboard
5. "Metrik Systems DOESN’T CHANGE OPERATIONS, WE BUILD ON EXISTING WORKFLOWS" — 3 langkah
6. "THE BEST INVESTMENT YOU WILL MAKE THIS YEAR" — tombol "SIGN UP" + 2 kartu harga
7. "THE Metrik Systems EFFECT" — teks + 3 statistik
8. "THEY TRUST US" (kedua) — carousel testimoni 4 slide
9. CTA penutup — "TURN WASTE INTO OPPORTUNITY. HACK THE FLOW. JOIN Metrik Systems."
10. Footer (termasuk newsletter, "EN / FR", wordmark raksasa "Metrik Systems")

### 6.2 Pricing (/pricing)
1. Header (sama seperti homepage)
2. Hero — eyebrow "PRICING", H1 "We are asset managers for your waste.", tombol "Get my estimate", "Security & data"
3. "ONE SIMPLE RULE: 5% OF THE WASTE UNDER MANAGEMENT"
4. "WHAT OUR CLIENTS PAY ON AVERAGE"
5. "WHAT IS INCLUDED"
6. Tabel "FROM LIABILITY TO ASSET"
7. FAQ — "FREQUENTLY ASKED QUESTIONS" (3 Q&A)
8. Penutup — "WHAT IS YOUR WASTE WORTH?" + tombol "Book a call"
9. Footer (sama seperti homepage)

### 6.3 About (/about)
1. Header (sama seperti homepage)
2. Hero — H1 "WE ARE WASTIVISTS", subheading "TRASH IS THE NEXT BUSINESS REVOLUTION"
3. Manifesto (diringkas; hanya string pendek yang tercatat dikutip verbatim — lihat §7.3)
4. "THE Metrik Systems EFFECT" — statistik yang sama seperti homepage
5. Penutup — "READY TO TURN YOUR WASTE INTO AN ASSET?" + tombol "Try it for free", "Book a call"
6. Footer (sama seperti homepage)

### 6.4 Contact (/contact)
1. Header (sama seperti homepage)
2. Hero — H1 "CONTACT US"
3. Kalender booking Scheduler — "Metrik Systems - 1x1 with Nico Bramel" (snapshot 26 Nov 2026)
4. CTA penutup / footer (sama seperti homepage)

### 6.5 Halaman 404 custom (not-found.html — untuk /blog dan /careers)
1. Header (sama seperti homepage)
2. H1 "THIS PAGE DRIFTED INTO THE WASTE STREAM. TRY ANOTHER ROUTE.", tombol "Back to the home", "404" raksasa
3. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Header (semua halaman)
- Logo: "Metrik Systems" (kiri).
- Nav: "Solutions", "Pricing", "About" (dalam urutan itu).
- Tombol: "Book a demo call" (outline putus-putus) dan "Login" (merah).
- Pemilih bahasa "EN / FR" ada di FOOTER, bukan header.
- Header sticky — tetap di atas saat halaman di-scroll.

### 7.2 Homepage — Hero
- H1: "Trash is cash" (dirender sebagai "Trash is" / "cash").
- Copy hero:
  - "FREE 30 DAYS TRIAL"
  - "Metrik Systems AUDITS YOUR BINS AND INVOICES TO IDENTIFY SAVINGS, OVERCHARGES AND RECYCLABLE MATERIALS —"
  - "UPLOAD ONE WASTE INVOICE. SEE WHAT YOU COULD SAVE."
- Tombol: "Book a call".
- Di bawah: "SCROLL DOWN TO DISCOVER".
- Gambar hero: excavator mengangkat scrap metal di antara tumpukan limbah elektronik di tempat daur ulang. Gambar asli diganti panel berlabel di replika.

### 7.3 Homepage — "THEY TRUST US" (strip logo)
- Judul: "THEY TRUST US".
- Strip logo klien HANYA gambar (logo yang terbaca di screenshot termasuk Aerolis Industries, Voltera, tapi nama TIDAK ada di lapisan teks halaman — replika memakai placeholder berlabel, bukan logo asli).
- Tidak ada marquee yang teramati.

### 7.4 Homepage — "HOW Metrik Systems HELPS YOU TURN TRASH INTO CASH."
- Judul: "HOW Metrik Systems HELPS YOU TURN TRASH INTO CASH."
- Chip audiens: "EHS", "PURCHASING", "FINANCE", "SUSTAINABILITY".
- Frasa benefit (semua yang tercatat): "No spreadsheets", "Auto-review invoices", "Monitor managers", "Flag overcharges", "Cut Costs", "Stop Overcharging", "Track Contracts", "Real Recyclable Prices", "Best Recyclable Prices", "Waste into Revenue", "Cut Reporting Costs", "Faster ESG Reporting", "Track Resources", "Zero-Waste Ops", "Supplier/Product WasteScore".
- Catatan jujur: variasi konten per chip audiens tidak tercatat — chip tidak diklik saat observasi, jadi frasa benefit ditampilkan sebagai satu daftar.
- Gambar dashboard (panel berlabel di replika) dengan alt text yang tercatat:
  - Grafik melingkar: "24.05% breakdown of waste category as other plastics"
  - Analisis invoice: "current cost $58,650.21, ideal cost $39,4…" (TERPOTONG di alt text — jangan karang lanjutannya)
  - Grafik: "Waste Invoice 2025"
  - Grafik jejak karbon: "footprint before at 44.16 tCO2eq, footprint after…" (terpotong di alt text)

### 7.5 Homepage — "Metrik Systems DOESN’T CHANGE OPERATIONS, WE BUILD ON EXISTING WORKFLOWS"
- Judul: "Metrik Systems DOESN’T CHANGE OPERATIONS, WE BUILD ON EXISTING WORKFLOWS".
- 3 langkah:
  - "01 SCAN — UPLOAD YOUR LAST WASTE MANAGEMENT INVOICE. UPLOAD YOUR CONTRACT. WE FIND ON AVERAGE 10 OPTIMIZATIONS IN LESS THAN 1 MINUTE."
  - "02 ANALYSE — UPLOAD A COUPLE OF PICTURES OF YOUR MOST COMMON WASTE STREAMS. WE ASSESS THE QUALITY OF YOUR MATERIALS."
  - "03 MONETIZE — USE OUR AI AGENT TO FIND WHO IS READY TO OFFER YOU THE BEST PRICE."

### 7.6 Homepage — "THE BEST INVESTMENT YOU WILL MAKE THIS YEAR"
- Judul: "THE BEST INVESTMENT YOU WILL MAKE THIS YEAR".
- Tombol: "SIGN UP".
- Dua kartu, tulis persis dengan pola "$" SETELAH angka seperti di situs:
  - "FREE IMPACT ASSESSMENT — 10-DAYS ACCESS — 0$ / month HT — YOU TEST IT. YOU SEE HOW MUCH VALUE YOU CAN UNLOCK FROM YOUR WASTE. WE DEBRIEF."
  - "WASTE-TO-VALUE — STARTS AT 2000$ / month HT — WE SCAN YOUR WASTE, YOU CASH IN."
- "HT" = hors taxes, tulis seperti di situs.

### 7.7 Homepage — "THE Metrik Systems EFFECT"
- Judul: "THE Metrik Systems EFFECT".
- Teks: "IN UNDER A YEAR, WE UNCOVER HIDDEN SAVINGS, BOOST REVENUE FROM RECYCLABLES, AND ELIMINATE THE MANUAL TASKS SLOWING YOUR TEAMS DOWN. MORE REVENUE, LOWER COSTS, ZERO WASTED TIME. THAT’S THE Metrik Systems EFFECT."
- Statistik (di situs asli):
  - "+ 100 000 USD IN REVENUES FROM SELLING RECYCLABLE MATERIALS"
  - "30% SAVED ON YOUR WASTE MANAGEMENT CONTRACT"
  - "200 HOURS PER WEEK SAVED IN USELESS EXCEL SHEET AND REGULATORY REPORTING"
- Statistik tampil statis (bukan counter animasi) di screenshot.
- Penanganan kelas-Kontu: di BUILD, statistik pertama ditulis "+ 100 000 $ IN REVENUES FROM SELLING RECYCLABLE MATERIALS" (tanda "$" saja, TANPA kata "USD"); literal "USD" di situs asli didokumentasikan di sini (§12) dan di laporan beda.

### 7.8 Homepage — "THEY TRUST US" (carousel testimoni, 4 slide)
- Judul: "THEY TRUST US" (kemunculan kedua).
- Carousel MANUAL — kontrol "Click to see next", dot "Go to slide 1–4"; autoplay TIDAK teramati.
- Slide 1: "CLEMENT — INDUSTRIAL MAINTENANCE MANAGER AT Aerolis Industries — WE WANTED TO KNOW THE MONTHLY BUYBACK PRICES FOR MATERIALS AND UNDERSTAND HOW TO OPTIMIZE OUR WASTE…" (terpotong di tampilan)
- Slide 2: "BASILE — PROJECT MANAGER — VOLTERA — WE NEEDED COMPLETE TRANSPARENCY TO OPTIMIZE OUR WASTE MANAGEMENT COSTS AND ENVIRONMENTAL PERFORMANCE…"
- Slide 3: "JEAN-LUC — PRESIDENT — SYVAL — 30% OF OUR MIXED WASTE CONSISTED OF PLASTIC. WITH Metrik Systems, WE LITERALLY USED AI TO DECLARE WAR ON…"
- Slide 4: "ROSALIE — DIRECTOR OF OPERATIONS — NORVANE — IT IS VERY IMPRESSIVE TO SEE THE OPTIMIZATIONS DISCOVERED BY Metrik Systems AND VERY REASSURING TO HAVE O…" (terpotong di tampilan)
- Jangan karang kelanjutan quote — tulis yang tercatat + catatan jujur bahwa teks lengkap tidak sepenuhnya terbaca.

### 7.9 Homepage — CTA penutup
- Judul: "TURN WASTE INTO OPPORTUNITY. HACK THE FLOW. JOIN Metrik Systems."
- Teks: "AT Metrik Systems, WE TURN DISCARDED MATERIALS INTO NEW POSSIBILITIES. WE COMBINE CUTTING-EDGE AI AND HANDS-ON WASTE EXPERTISE TO TURN YOUR WASTE INTO MEASURABLE, COMPLIANT VALUE."
- Tombol: "Try it for free", "Book a call".

### 7.10 Footer (semua halaman)
- "©MetrikSystems2025", "BACK TO THE TOP".
- Kolom "SOLUTIONS — AI inspection, Material identification, Monitor your Waste Management Contract, Automated, Clean, Compliant Data, ROI".
- Kolom "ABOUT US — About, Pricing".
- Kolom "RESOURCES — Linkedin".
- Kolom "PLUS — Contact, Terms and conditions".
- "Metrik Systems NEWSLETTER — Enter your Email to subscribe" (tombol submit panah merah + ikon LinkedIn — form TIDAK diisi).
- "EN / FR".
- Wordmark raksasa "Metrik Systems" di paling bawah.
- Tidak ada email/telepon di footer atau di mana pun yang teramati.

### 7.11 Pricing (/pricing)
- Judul halaman: "Pricing: 5% of Waste Under Management | Metrik Systems".
- Eyebrow: "PRICING"; H1: "We are asset managers for your waste."
- Copy (diringkas di observasi): limbah saat ini adalah liabilitas/biaya di P&L, Metrik Systems memindahkannya ke sisi aset (material dipulihkan, dijual kembali, dan dilacak), fee mengikuti logika asset-manager.
- Tombol: "Get my estimate", "Security & data".
- TIDAK ada tier plan dan TIDAK ada toggle billing.
- Aturan tunggal: "ONE SIMPLE RULE: 5% OF THE WASTE UNDER MANAGEMENT"; "We charge 5% of the total waste under management. No per-transaction fee, no per-user fee, no hidden extras."
- Rata-rata: "WHAT OUR CLIENTS PAY ON AVERAGE — On average, our clients pay €24,000 / $24,000 per year."
- "WHAT IS INCLUDED":
  - "Unlimited transactions: every collection, invoice, slip and sale of materials."
  - "Bulletproof compliance and traceability: audit-ready data for your registers and reporting."
  - "Waste management cost reduction: invoices and contracts checked, overcharges flagged."
  - "A massive boost in reuse and recyclability: materials identified, priced and matched with buyers."
  - "Plenty of alternatives to landfill and incineration: more outlets for each waste stream."
- Tabel "FROM LIABILITY TO ASSET":
  - P&L: "Cost of disposal" vs "Savings and revenue from materials"
  - Data: "Spreadsheets, scattered invoices" vs "Clean, compliant, shared data"
  - End of life: "Landfill, incineration" vs "Reuse, recycling, resale"
- FAQ — "FREQUENTLY ASKED QUESTIONS":
  - "How much does Metrik Systems cost? — Metrik Systems charges 5% of the total waste under management. On average, clients pay €24,000 / $24,000 per year."
  - "Are transactions limited? — No. The number of transactions is unlimited."
  - "Can I test before committing? — Yes. Send us one waste invoice, one photo of a waste stream or one waste register, and we will show you what we find."
- Penutup: "WHAT IS YOUR WASTE WORTH? Share one invoice, one photo or one waste register. We estimate your waste under management and what you can recover." Tombol: "Book a call".
- TIDAK ada free plan/trial yang dinamai di /pricing (trial hanya di homepage).

### 7.12 About (/about)
- Judul halaman: "Turn waste into profit with AI-powered waste management".
- H1: "WE ARE WASTIVISTS".
- Subheading: "TRASH IS THE NEXT BUSINESS REVOLUTION".
- Manifesto diringkas di observasi; hanya string pendek yang tercatat yang dikutip verbatim:
  - "THIS IS NOT ABOUT ‘GREEN IS GOOD’. THIS IS ABOUT COMMON SENSE."
  - "YOU SAY TRASH. WE SAY CASH."
  - Ringkasan isi manifesto (bukan kutipan penuh): sampah dipandang sebagai ujung jalan/biaya untuk dikubur, dibakar, dan dilupakan; visi Metrik Systems adalah tidak ada "waste", hanya "secondary materials" — aset tersembunyi; setiap data yang terlewat adalah blind spot; setiap workflow usang adalah rem bagi margin; revolusi berikutnya bukan hanya digital — mengubah yang tak terlihat menjadi pendapatan dan yang diabaikan menjadi dampak; tools plug-and-play, human-first, zero disruption, maximum return.
- "THE Metrik Systems EFFECT" dengan statistik yang sama seperti homepage (lihat §7.7; di build statistik pertama ditulis dengan "$" saja).
- Penutup: "READY TO TURN YOUR WASTE INTO AN ASSET? AT Metrik Systems, WE TURN DISCARDED MATERIALS INTO NEW POSSIBILITIES. WE COMBINE CUTTING-EDGE AI AND HANDS-ON WASTE EXPERTISE TO TURN YOUR WASTE INTO MEASURABLE, COMPLIANT VALUE." Tombol: "Try it for free", "Book a call".
- Tidak ada nama/bio tim yang ditampilkan.

### 7.13 Halaman 404 custom (not-found.html — /blog dan /careers)
- Judul halaman: "Not Found".
- H1: "THIS PAGE DRIFTED INTO THE WASTE STREAM. TRY ANOTHER ROUTE."
- Tombol: "Back to the home", dengan "404" raksasa di bawah.
- TIDAK ada pengganti Blog ("Blog" tidak ada di nav/footer) dan TIDAK ada daftar pekerjaan/gaji untuk Careers ("Careers" tidak ada di nav/footer).

### 7.14 Contact (/contact)
- Judul halaman: "Contact".
- H1: "CONTACT US".
- TANPA form konvensional — kalender booking Scheduler: "Metrik Systems - 1x1 with Nico Bramel", kalender "November 2026" (26 Nov terpilih; 27 dan 30 Nov juga bisa dipilih), "Meeting location — Video Meet", "Meeting duration — 20 mins", "What time works best? Showing times for November 26, 2026", zona waktu "UTC +03:00 Baghdad, Bahrain, Istanbul, Qatar", waktu "7:15 pm" dan "7:30 pm" 26 Nov 2026.
- Tanggal/waktu ini adalah SNAPSHOT observasi — replika memakai panel kalender statis dengan catatan jujur bahwa ini snapshot 26 Nov 2026, bukan kalender live.
- Tidak ada email/telepon di /contact. Tidak ada yang diisi/dipesan.

## 8. KOMPONEN & INTERAKSI

- Carousel testimoni homepage: manual, 4 slide, kontrol "Click to see next" + dot "Go to slide 1–4"; autoplay tidak teramati.
- Chip audiens (EHS / PURCHASING / FINANCE / SUSTAINABILITY): tampil sebagai chip/tab; perilaku saat diklik tidak terverifikasi.
- Header sticky: tetap di atas saat scroll.
- Section terungkap saat scroll (scroll-reveal).
- Kalender booking /contact: pemilih tanggal/waktu/durasi/zona waktu; tanggal 26 Nov 2026 terpilih saat observasi; tidak ada tanggal/waktu yang dipilih atau dikirim.
- Form newsletter footer: satu field "Enter your Email to subscribe" + tombol submit panah merah; tidak diisi.
- Tombol "Book a demo call", "Book a call", "Try it for free", "SIGN UP", "Get my estimate", "Security & data", "Login": tujuan setelah klik tidak diklik/diverifikasi.
- Dropdown "Solutions": isinya tidak dibuka/diverifikasi.
- Pemilih bahasa "EN / FR": perilaku tidak diuji.
- "BACK TO THE TOP": perilaku tidak diuji.
- Efek hover: tidak diuji.

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel testimoni homepage — pergantian slide saat "Click to see next" diklik | Klik "Click to see next" | Slide berganti ke slide berikutnya (1 / 4 sampai 4 / 4); konten slide berubah saat kontrol digunakan | tidak tercatat | V |
| 2 | Carousel testimoni homepage — pergantian slide lewat dot "Go to slide 1–4" | Klik dot | Slide berpindah ke slide yang dipilih (1–4) | tidak tercatat | V |
| 3 | Header sticky tetap di atas saat scroll | Scroll | Header tetap terlihat di atas halaman saat halaman di-scroll; section berurutan tampil saat scroll | tidak tercatat | V |
| 4 | Chip audiens EHS / PURCHASING / FINANCE / SUSTAINABILITY — pergantian konten benefit | Klik chip (tidak diklik saat observasi) | Chip tampil sebagai tab/audiens; variasi konten per chip tidak terverifikasi | tidak tercatat | B |
| 5 | Dropdown nav "Solutions" | Klik tombol (tidak dibuka saat observasi) | Isi menu dropdown / sub-halaman tidak terverifikasi | tidak tercatat | B |
| 6 | Tujuan tombol CTA — "Book a demo call", "Book a call", "Try it for free", "SIGN UP", "Get my estimate", "Security & data" | Klik tombol (tidak diklik saat observasi) | Tujuan / halaman setelah klik tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol header "Login" — alur sign-in | Klik tombol (tidak diklik saat observasi) | Halaman / alur di balik login tidak terverifikasi | tidak tercatat | B |
| 8 | Umpan balik submit form newsletter footer ("Enter your Email to subscribe", tombol panah merah) | Submit form (tidak diisi/dikirim saat observasi) | Pesan sukses / perilaku setelah submit tidak terverifikasi | tidak tercatat | B |
| 9 | Kalender booking Scheduler di /contact — pemilihan tanggal/waktu | Klik tanggal/waktu (tidak dipilih/dikirim saat observasi) | Tanggal 26 Nov 2026 terpilih saat tiba; 27 dan 30 Nov juga bisa dipilih; waktu "7:15 pm" dan "7:30 pm" tampil untuk 26 Nov; perilaku setelah memilih tidak terverifikasi | tidak tercatat | B |
| 10 | Pemilih bahasa "EN / FR" di footer | Klik pemilih (tidak diuji saat observasi) | Versi bahasa di luar halaman EN yang teramati tidak terverifikasi | tidak tercatat | B |
| 11 | Tombol footer "BACK TO THE TOP" | Klik tombol (tidak diklik saat observasi) | Perilaku scroll kembali ke atas tidak terverifikasi lewat klik | tidak tercatat | B |
| 12 | Loader / preloader | Saat halaman dimuat | Tidak ada loading screen, spinner, progress bar, atau teks "loading" yang teramati di keenam URL; halaman langsung dirender | tidak tercatat | X |
| 13 | Pemutaran video | — | Tidak ada elemen <video>, thumbnail video, tombol play, autoplay, atau durasi video yang teramati; hero adalah gambar diam | tidak tercatat | X |
| 14 | Autoplay carousel testimoni | Saat halaman tampil | Carousel tidak maju sendiri selama waktu di halaman; hanya berubah saat kontrol digunakan | tidak tercatat | X |
| 15 | Marquee strip logo "THEY TRUST US" | Saat halaman tampil | Strip logo klien tampil statis; tidak ada gerakan marquee yang teramati | tidak tercatat | X |
| 16 | Counter animasi statistik "+ 100 000 USD / 30% / 200 HOURS" | Saat section tampil | Statistik tampil statis di screenshot; bukan counter animasi | tidak tercatat | X |
| 17 | Kata berputar / teks scramble / glitch | — | Tidak ada kata berputar atau teks scramble/glitch yang teramati | tidak tercatat | X |
| 18 | Efek hover | Hover | Tidak ada efek hover yang diuji atau teramati jelas | tidak tercatat | X |
| 19 | Efek kursor kustom | Gerakan kursor | Tidak ada perilaku kursor kustom yang teramati | tidak tercatat | X |
| 20 | Cookie banner / pop-up / modal | Saat halaman dimuat | Tidak ada cookie banner, pop-up, atau modal yang muncul di keenam halaman selama sesi ini | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 17 gerakan.

## 9. ALUR

- Masuk homepage: langsung tampil ke hero (tidak ada loader, tidak ada entry gate).
- Header: "Pricing" → /pricing; "About" → /about; logo "Metrik Systems" → homepage; "Solutions" → dropdown (isi tidak terverifikasi); "Book a demo call" / "Login" → tujuan tidak terverifikasi.
- Homepage: "Book a call" / "Try it for free" / "SIGN UP" → tujuan tidak diklik; carousel testimoni → klik "Click to see next" / dot untuk ganti slide.
- Pricing: "Get my estimate" / "Security & data" → tujuan tidak diklik; "Book a call" → tujuan tidak diklik.
- About: "Try it for free" / "Book a call" → tujuan tidak diklik.
- Contact: lihat kalender Scheduler (November 2026, 26 Nov terpilih) → pilih tanggal/waktu → tidak ada yang dipilih/dipesan; tidak ada form konvensional.
- /blog dan /careers: tampil halaman 404 custom → "Back to the home" → homepage.
- Footer: newsletter — isi email → tombol panah merah (tidak diisi/dikirim); "EN / FR" → tidak diuji; "BACK TO THE TOP" → tidak diklik.

## 10. RESPONSIF

- Hanya desktop yang teramati (screenshot 1919×998).
- Layout mobile/tablet tidak terverifikasi — jangan ditebak, tulis "tidak tercatat" bila ditanya.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader.
- Tidak ada elemen <video>.
- Tidak ada cookie banner, pop-up, atau modal.
- Tidak ada tier plan dan tidak ada toggle billing di /pricing.
- Tidak ada free plan/trial yang dinamai di /pricing.
- Tidak ada form kontak konvensional di /contact (hanya kalender booking Scheduler).
- Tidak ada halaman Blog (hanya 404 custom) dan tidak ada halaman Careers / daftar pekerjaan / gaji.
- Tidak ada nama/bio tim di /about.
- Tidak ada email/telepon di footer atau di mana pun yang teramati.
- Tidak ada marquee, counter animasi, atau autoplay carousel.
- Tidak ada pemilih bahasa di header ("EN / FR" hanya di footer).

## 12. YANG BELUM PASTI

- Teks verbatim lengkap keempat testimoni (terpotong di tampilan halaman/screenshot); kelanjutan quote tidak dikarang.
- Alt text dashboard: "current cost $58,650.21, ideal cost $39,4…" dan "footprint before at 44.16 tCO2eq, footprint after…" — keduanya terpotong di alt text.
- Nama logo klien di strip "THEY TRUST US" (hanya gambar, bukan teks) — hanya Aerolis Industries dan Voltera yang terbaca di screenshot; nama lainnya tidak tercatat.
- Isi dropdown "Solutions" dan sub-halaman apa pun di baliknya.
- Tujuan "Book a demo call", "Book a call", "Try it for free", "SIGN UP", "Get my estimate", "Security & data", dan alur "Login".
- Link footer "Terms and conditions" dan LinkedIn (tidak dibuka/diverifikasi).
- Pengiriman form newsletter; alur booking /contact di luar melihat waktu yang tersedia.
- Versi bahasa EN/FR apa pun di luar halaman EN yang teramati.
- Layout mobile/tablet; perilaku cookie pada kunjungan pertama/baru di luar sesi ini.
- Warna hex dan berat font persis (hanya perkiraan visual dari screenshot).
- Statistik situs asli: "+ 100 000 USD IN REVENUES FROM SELLING RECYCLABLE MATERIALS" — kata "USD" literal di situs asli. Di BUILD, statistik ini ditulis "+ 100 000 $ IN REVENUES FROM SELLING RECYCLABLE MATERIALS" (tanda "$" saja, TANPA kata "USD"), sesuai aturan penanganan kelas-Kontu; literal "USD" didokumentasikan di sini dan di laporan beda.
- Paragraf manifesto /about yang panjang diringkas di observasi — hanya string pendek yang tercatat yang dikutip verbatim.
