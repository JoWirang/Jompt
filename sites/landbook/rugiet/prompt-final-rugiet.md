Bangun ulang website Kestrel Medical agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Kestrel Medical

- URL: https://kestrelmedical.example
- Jenis situs: Telehealth performa pria (Performance Medicine for Men)
- Tanggal observasi: 27 Nov 2026 (06:48–06:54 +03), viewport desktop 1919×998; homepage dimuat langsung dan direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kestrel Medical
- URL: https://kestrelmedical.example
- Jenis situs: Telehealth performa pria
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:48–06:54 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /about dan /contact 404 dengan template yang sama; /blog termuat; /careers redirect off-site.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404, tanpa redirect, URL tetap |
| About | /about | 404, tanpa redirect, URL tetap |
| Blog | /blog | Termuat, tanpa redirect ("THE MANUAL") |
| Contact | /contact | 404, tanpa redirect, URL tetap |
| Careers | /careers | Redirect off-site ke https://kestrelmedical.example |

- TIDAK ADA loader/spinner saat load atau reload.
- Header: stickiness TIDAK dapat diverifikasi karena overlay penawaran menutupinya setelah scroll pertama — replika pakai header non-sticky + catatan.
- Overlay penawaran full-screen muncul segera setelah reload / saat scroll pertama (pemicu dan timing persis TIDAK diukur) dan menutupi seluruh viewport di setiap scroll berikutnya — section homepage bawah TIDAK dapat dilihat langsung di screenshot dan dilaporkan dari konten halaman di belakangnya — catat di §12.
- Dialog cookie homepage (kartu putih tengah bawah) dibiarkan tidak disentuh; ia berada di atas overlay penawaran dan sebagian menutupi small print bawah penawaran.

## §3. DESAIN GLOBAL

- Palet teal + oranye + putih + hitam; bar pengumuman oranye; overlay penawaran latar teal.
- Tipografi sans-serif; headline besar; kartu gelap translusen di hero.

## §4. HEADER (HOMEPAGE)

- Bar pengumuman oranye di atas "BLACK FRIDAY: 25% off starts now" + countdown live (berdetak sekali per detik — replika pakai countdown live JS + catatan — nilai yang teramati 01h 11m 07s → 01h 06m 14s).
- Header: wordmark vertikal putih "Kestrel Medical" di tepi kiri (teks saja) + nav pill "All Treatments" + "Sex" / "Peptides" / "Testosterone" / "Labs" / "Sleep" / "Weight" / "Hair" + kanan pill putih "Get Started" dan "Log in" (TIDAK diklik) — replika pakai header non-sticky + catatan.

## §5. HOMEPAGE

### Hero
- Foto pantai full-bleed (panel berlabel): pria tua berambut abu-abu memakai wetsuit hitam memegang papan selancar kuning di atas kepala, laut dan langit di belakangnya.
- Headline (kanan) "Get clinical-grade confidence" + subheadline "Take back your health with treatments designed by board-certified physicians delivered discreetly to your door."
- 3 kartu gelap translusen di bawah: "Improve performance with Ready™ — Best-selling 3-in-1 for ED" (pack tablet teal — panel berlabel), "Increase your testosterone — Prescription therapy for men" (tablet putih — panel berlabel), "Support longevity with peptides — BPC-157, TB-500, Sermorelin & more" (vial — panel berlabel).

### Section 1 — social proof
- "700k+ men choose Kestrel Medical®" + "Kestrel Medical is rated EXCELLENT on Trustpilot" (bintang terpotong di fold — catat di §12) + logo pers Men's Health, motion magazine, Esquire, Forbes, Inc., Time, WebMD, Men's Journal (teks saja).

### Section 2 — produk
- "This is the science of never settling" + tombol filter "Best Sellers" / "Sex" / "Peptides" / "Testosterone" / "Labs" / "Sleep" / "Weight" / "Hair" (TIDAK diklik) + carousel produk 6 slide (panel berlabel): Ready™ ("3-in-1 ED", "Best Seller", "25% off", "The original 3-in-1 brain and body, arousal-boosting ED treatment"), Go Long ("2-in-1 PE", "25% off"), BPC-157 (Peptide/Recovery, "Built for targeted recovery and repair", TIDAK ADA badge diskon), Testosterone Rx ("Labs Required", "25% off", "Enclomiphene supports your body's natural testosterone production"), Sermorelin (Peptide/Recovery, "Supports lean muscle, sleep and recovery"), Recharge (Sleep, "25% off", "Helps you fall asleep faster and stay asleep for longer") — masing-masing tautan "Get Started" dan "Learn more" (TIDAK diklik).
- TIDAK ADA harga dolar di mana pun di homepage (pencarian "$" kosong; hanya "25% off") — JANGAN tampilkan harga.

### Section 3 — dokter
- "Backed by leading doctors in performance medicine" + carousel dokter 11 slide: Natalya Lopushnyan MD (Urology), Justin Houman MD (Urology), Katherine Klos MD (Urology), Alex Tatem MD (Urology & Longevity), Thomas Nabity MD (Longevity Medicine), James Stinson III MD (Urology), Nicholas Farber MD (Urology), Kevin McVary MD (Urology), Vipul D. Khanpara MD (Chief Medical Officer), Andrew Y. Sun MD (Urology), Asim Roy MD (Sleep Medicine) + "Medical Advisory Board Members trained at:" + logo Stanford, Harvard, Mayo Clinic, UCLA, UC San Diego, Northeast Ohio Medical University, University of Washington, UC Irvine, UC Berkeley, UCB, Rutgers University New Jersey (teks saja) + tautan "Explore treatments" (TIDAK diklik).

### Section 4 — Ready
- "Ready™ is the original brain and body ED medication" + "Ready's 3-in-1 ED formulation doesn't just boost blood flow, it helps to prime the brain for arousal" + 3 poin bernomor: 1 "Faster onset, more reliable results" (larut di bawah lidah); 2 "Ready™ targets brain and body" (apomorphine/dopamine, sildenafil — teks terpotong); 3 "Precision formulated without compromise" (teknologi masking rasa pahit, 6+ tahun pengujian formulasi).

### Section 5 — cara kerja
- "From consultation to confidence in a couple of days" + "Real medical care without the hassle. Answer questions, connect with a doctor, get treated." + 3 langkah: "Complete a health assessment" (kuesioner cepat 5 menit, aman/privat), "Fast and free doctor review" (dokter AS berlisensi, rencana personal), "Medication ships fast and discreetly" (kemasan discreet dalam 48 jam).

### Section 6 — testimoni
- Trustpilot "EXCELLENT" + "Rated 4.5 out of 5 stars" + carousel 9 slide + kutipan satu baris yang diatribusikan ke Calvin W., Amit S., Alexander W., Brandon M., Gabriel D., Michael T., Michael R., Ron A., James K. — kata-kata lengkap terpotong — replika tampilkan nama + kutipan singkat/dirangkas + catatan.

### Section 7 — Made in America
- "Made in America" + "Compounded in the USA by licensed pharmacies" (gambar bendera — panel berlabel).

### Section 8 — goals
- "Your goals, our treatments" + "Real medical expertise without the waiting rooms or inconvenience." + 6 kartu gambar (panel berlabel): "Get deep, restful sleep", "Get in shape", "Feel like yourself again", "Last longer in bed", "Have your best sex", "Increase strength and energy".

### Section 9 — blog
- "Learn more about men's health through Kestrel Medical" + carousel blog 6 slide (judul saja): "How Do I Know If Kestrel Medical Ready Is Right for Me?", "What Is Enclomiphene? Testosterone Alternative Explained", "10 Early Erectile Dysfunction Symptoms Every Man Should Recognize", "Kestrel Medical Ready vs Bluechew Gold: Which ED Medication Actually Delivers?", "Is TRT Safe? What the Research Says", "Is Erectile Dysfunction Normal at 30? Causes and Fast-Acting Solutions".

### Overlay penawaran full-screen
- Replika tampilkan overlay + catatan: latar teal + kiri jar gelap tablet abu-abu bertanda "R" + pack tablet teal + vial kecil "PEPTIDES Injection" tutup oranye (panel berlabel) + kanan pill "Our lowest price of the year" + "25% off" raksasa + "better health starts now" + field putih "Enter your email" + tombol hitam "Claim my offer" + small print "*Excludes labs. Valid through 11.26.2026" + "FSA/HSA eligible" + "700,000+ members" + "Clinician-prescribed" + tombol "Close" (×) kanan atas (TIDAK diklik — replika tampilkan overlay + tombol close non-fungsional + catatan — field email TIDAK diisi).

## §6. FOOTER

- Footer: wordmark besar "Kestrel Medical" (teks saja) + heading "Performance Medicine for Men" + "Rated Excellent On Trustpilot" + "Get the Kestrel Medical App — Doctor messages, prescriptions, refills, and deliveries." + tautan aplikasi Apple dan Google (ikon saja — TIDAK diklik).
- Kolom: Treatments (All Treatments, Sex, Testosterone, Peptides, Sleep, Weight, Hair); Company (Reviews, Medical Team, Careers, Appreciation Program); Learn (Science, Blog, Find Your Sex Score); Legal (Privacy Policy, Terms and Conditions, Telehealth Consent, Privacy Choices, Notice of Privacy Practices); Support (FAQ, Log In, hello@kestrelmedical.example, (855) 581-9620, jam "M–F 8:30am–5:30pm CT", "Sat 11am–4pm CT") (TIDAK diklik).
- Ikon sosial Instagram, Facebook, Youtube, Linkedin, X, TikTok + badge "LegitScript Certified" dan "HIPAA Compliant" + "© 2026 Kestrel Medical. All rights reserved."
- TIDAK ADA alamat jalan/pos — JANGAN karang.

## §7. DIALOG COOKIE

- Dialog cookie homepage (dibiarkan tidak disentuh — replika tampilkan dialog + catatan): kartu putih tengah bawah + heading "Your Privacy Choices" + teks (diringkas: situs memakai cookie dan teknologi pelacakan untuk pengalaman, analitik dan pemasaran; informasi dapat dibagikan ke pihak ketiga untuk iklan) + tombol "Accept All", "Reject All", plus "More Choices", "See our privacy policy", "Powered by Transcend", switch bahasa (TIDAK diklik) — ia berada di atas overlay penawaran dan sebagian menutupi small print bawah penawaran.

## §8. 404 (404.html — template yang sama untuk /pricing + /about + /contact)

- TANPA redirect, URL tetap. Judul browser "undefined | Kestrel Medical" (judul tab /about ditampilkan sebagai "Kestrel Medical" setelah loading — catat di §12).
- Halaman putih polos dengan header Kestrel Medical normal dan bar Black Friday + "NOT FOUND" raksasa terpusat + sub-teks persis "Could not find requested resource" + tombol hitam "Return Home" (TIDAK diklik).
- TIDAK ADA konten, TIDAK ADA form, TIDAK ADA footer yang terlihat.

## §9. BLOG (blog.html — dari /blog)

- Judul "THE MANUAL | Kestrel Medical". Area header abu-abu muda + H1 hitam raksasa "THE MANUAL" + subheading "Learn more about men's health through Kestrel Medical."
- Grid artikel 10 kartu di halaman 1 (gambar — panel berlabel — + judul + "Read more" (TIDAK diklik)): "What Is Enclomiphene? Testosterone Alternative Explained", "Breaking the Cycle: Understanding and Overcoming Premature Ejaculation" (oleh Dr. Justin Houman), "What Is Erectile Dysfunction and What Causes It?", "Is TRT Safe? What the Research Says", "Natural vs Prescription ED Treatment: Honest Comparison", "Erectile Dysfunction at 60: Common, Treatable, and Worth Addressing", "Erectile Dysfunction at 50: What to Expect and Your Options", "Erectile Dysfunction at 30: Why It Happens and What to Do", "Kestrel Medical Ready Ingredients: What Is Inside and Why It Works", "Are Gas Station Sex Pills Safe? What Testing Shows".
- Pagination: Halaman 1–5 dan "Next page" (TIDAK diklik) + header/footer yang sama seperti homepage.
- TIDAK ADA form.

## §10. CAREERS (careers.html — redirect off-site ke https://kestrelmedical.example)

- Judul "Kestrel Medical Health Career Opportunities". Halaman putih polos + logo "Kestrel Medical" hitam kiri atas (teks saja) + "Share:" ikon Facebook/X/LinkedIn kanan atas (TIDAK diklik) + kotak intro (diringkas: Kestrel Medical Health sedang bertumbuh; jelajahi lowongan; jika tidak ada yang cocok, daftar email di footer untuk info lowongan baru) + H1 "Career Opportunities" + teks "No open positions at this time".
- Section footer "Get Updates" — "Are you interested in hearing about new opportunities at Kestrel Medical Health? Enter your email address to get a weekly email when new positions are posted." — dengan satu textbox email "Enter your email address" (TIDAK diisi — replika tampilkan field non-fungsional + catatan).
- Footer "Powered by HiringThing © 2026 | Privacy Policy", "ADMIN LOGIN | SUBSCRIBE VIA RSS" + bar cookie gelap terpisah di bawah (teks diringkas: situs memakai cookie untuk pengalaman dan analitik) + tombol oranye "Accept" — dibiarkan tidak disentuh (replika tampilkan bar + catatan).

## §11. PRICING / ABOUT / CONTACT

- /pricing, /about dan /contact semuanya 404 dengan template §8 — TIDAK ADA konten, TIDAK ADA form. Detail kontak hanya ada di footer homepage: hello@kestrelmedical.example, (855) 581-9620.

## §12. CATATAN & ANOMALI

- Section homepage bawah TIDAK dapat dilihat langsung di screenshot (tertutup overlay penawaran) dan dilaporkan dari konten halaman di belakangnya.
- Bintang Trustpilot di section 1 terpotong di fold.
- Judul tab /about ditampilkan sebagai "Kestrel Medical" setelah loading (awalnya "undefined | Kestrel Medical").
- Stickiness header TIDAK dapat diverifikasi; harga dolar apa pun TIDAK ADA di homepage atau halaman blog 1; alamat pos TIDAK ADA.
- Animasi: hanya countdown Black Friday yang berdetak turun detik demi detik; TIDAK ADA animasi scroll-triggered atau hover dan TIDAK ADA auto-play carousel yang teramati secara positif — carousel ada tetapi gerakannya TIDAK terverifikasi — replika tampilkan carousel statis + catatan.
- Kata-kata lengkap testimoni dan paragraf section Ready yang terpotong TIDAK dikutip penuh.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Countdown Black Friday berdetak turun per detik | Otomatis (per detik) | Angka countdown berkurang 01h 11m 07s → 01h 06m 14s | 1 detik | Terverifikasi |
| 2 | Overlay penawaran full-screen muncul setelah reload / scroll pertama | Reload / scroll pertama | Overlay teal menutupi seluruh viewport | Tidak ditiming | Terverifikasi |
| 3 | Header sticky/fixed | Scroll | Header tetap di atas saat scroll | Tidak terverifikasi | BELUM terverifikasi |
| 4 | Carousel produk 6 slide bergerak | Otomatis / klik | Slide produk berganti | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Carousel dokter 11 slide bergerak | Otomatis / klik | Slide dokter berganti | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Carousel testimoni 9 slide bergerak | Otomatis / klik | Slide testimoni berganti | Tidak terverifikasi | BELUM terverifikasi |
| 7 | Carousel blog 6 slide bergerak | Otomatis / klik | Slide blog berganti | Tidak terverifikasi | BELUM terverifikasi |
| 8 | Animasi scroll-triggered pada section | Scroll | Tidak ada animasi scroll-triggered yang teramati | Tidak ada | TIDAK ada |
| 9 | Animasi hover pada kartu/tombol | Hover | Tidak ada animasi hover yang teramati | Tidak ada | TIDAK ada |
| 10 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelmedical.example — dicek terminal 27 Nov 2026, homepage 778.662 byte, CSS 4 file, total 367.880 karakter (0983adfe3fac0aa5.css 332.335; 3e570ba17e89af9e.css 6.433; 4fd9774809e82bd3.css 9.781; df9e8c8b34a5e7f6.css 19.332).
- Font: Inter (font-main) + Space Grotesk (font-secondary) + DS2 Redward Mono + DS2 Review Wide + Review + Unthrift (cursive); file woff2 di /_next/static/media/ (mis. 06c266c86a6fa1e7-s.p.woff2).
- Warna token: oranye inti --color-core-orange #ffa200, charcoal #292524, hitam #000, latar #0e0e0e / #fff.
- Prompt box / elemen utama: tidak ada prompt box; transisi default --default-transition-duration var(--speed-md) = 0.3s; durasi Tailwind 100/150/200/300/500/700/1000ms; easing tersering ease (34×), ease-in-out (21×).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Progress slide carousel | var(--timeout, 4s) | linear | CSS (.slide-progress.animating) |
  | Akhir progress slide | var(--timeout, 0.3s) | ease-in | CSS (.slide-progress.ended) |
  | Rotasi / ticker | var(--speed, 8s) infinite | linear | CSS (.animate-rotate, .animate-ticker) |
  | Spinner preloader Swiper | 1s infinite | linear | CSS (swiper-preloader-spin) |
  | Pulse / spin | var(--animate-pulse) / var(--animate-spin) | — | CSS |
- Layout & mobile: H1 class .h2 — ukuran tidak tercatat pasti (beberapa definisi .h2 bersaing di CSS: 45px di hero v2, 48px !important di satu aturan); header .main-header transition-all (default 0.3s); breakpoint min-width 768/1024/1280/1440/2400px; prefers-reduced-motion ada (1 aturan).
- Yang BELUM TERAMATI: interval autoplay carousel produk/dokter/testimoni/blog (payload RSC homepage: "autoplay":"$undefined" — tidak dikonfigurasi; elemen .slide-progress tidak ada di HTML mentah homepage, jadi progress 4s di atas tidak dapat dipetakan ke carousel tertentu); durasi munculnya overlay penawaran (tidak ada aturan transisi overlay di CSS); durasi countdown (digerakkan JS, tidak ada setInterval di HTML mentah); stickiness header (tidak dapat diverifikasi dari CSS).
- Temuan: 0 <video> di HTML mentah; TIDAK ADA harga dolar di HTML mentah (konsisten dengan observasi).
