# Final Replica Prompt 1:1 — Kopi Senja Digital

- **URL:** https://kopisenjadigital.example
- **SITE TYPE:** E-commerce wellness testing service — Kopi Senja Digital (formerly Ruti): hair and saliva scan kits collected at home
- **Observation date:** 27 Nov 2026, 12:42–12:56 UTC (15:42–15:56 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 20 inspection report (laporan-inspeksi-batch-20-dps.md) + replika-attuned-health-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Kopi Senja Digital at https://kopisenjadigital.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "Our only sale of the year.Every kit is 30% off" (no space after "year.") and "Ends in3d 16h 17m" (no space after "in") stay exactly as extracted; "Ruti Saved Me Life. Literally." [sic] stays; "100%would recommend these products" (no space) stays; the joined manifesto extraction stays recorded as extracted.
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("$349", "$89", "$299", "$62.30", "ATTUNED30", "30% off", "5.0", "21 reviews", "$30k/year", "© 2026 Kopi Senja Digital, LLC"). The countdown is a LIVE value — it must tick down per minute with real JavaScript; NEVER hardcode the observed "16h 17m" / "13m" values.
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO cookie banner — do not add one. The accessibility notice, the black circular chat button and the floating accessibility menu are overlay chrome — they go in §12 only and are NOT built.
5. DO NOT CHANGE THE INTERACTION MODEL. The WELLNESS mega-menu opens on hover and shows instantly (no slide/fade was observed); the hover underline is a plain underline with no motion; the two marquees scroll horizontally in a continuous loop; the manifesto words change from pale grey to black word by word on scroll; sections fade/slide in on scroll. The "Add to cart" buttons were not click-tested, so keep them inert.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About view in the same file. No login flow, no form submission, no purchase.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The verified animations are: the per-minute countdown, the looping Christmas TV hero video, the word-by-word manifesto grey-to-black reveal, the scroll fade/slide of sections, and the two marquees. The mega-menu opening, the hover underline, the loading screen and any other counter are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. The hero video is a labelled placeholder panel describing the 1990s Christmas living room scene, never a playing video file; the "Runners at night" image and the founder photo are labelled placeholders, never invented images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured (the countdown's minute-step change was observed, not a duration).
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The cut-off sentences stay cut off at the cut point; the rest of the TV video messages stay unrecorded; the manifesto ends at the cut point.
15. THE CONTRADICTIONS stay as-is on both sides: the "Ruti" name in the About reviews vs "Kopi Senja Digital" everywhere else; the run-together text with no space ("Our only sale of the year.Every kit...", "Ends in3d") as shown on screen vs the spaced reading in notes; "Only sale of the year." vs "Our only sale of the year."
16. NO AUDIO IN THE BUILD. No audio element, no autoplay.
17. The countdown target is the sale end (Monday at 11:59pm ET) — compute it live in JavaScript; the displayed format is "Ends in Xd Yh Zm".

# SPECIFICATION

# Spesifikasi Replika 1:1 — Kopi Senja Digital

- **URL:** https://kopisenjadigital.example
- **JENIS SITUS:** Toko e-commerce layanan tes kesehatan (scan wellness / endurance dari sampel rambut dan air liur, dikumpulkan di rumah) — Kopi Senja Digital (dulu bernama Ruti)
- **Tanggal observasi:** 27 Nov 2026, 12:42–12:56 UTC (15:42–15:56 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian Site 1 (No. 296)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Kopi Senja Digital
- URL: https://kopisenjadigital.example
- Jenis situs: Toko e-commerce — menjual kit scan (Wellness Scan, Food & Supplement Scan, Endurance Scan) dari sampel rambut dan air liur yang dikumpulkan di rumah; hasil berupa laporan sistem tubuh + rekomendasi remedy
- Tanggal observasi: 27 Nov 2026
- Judul tab: "Kopi Senja Digital | Kopi Senja Digital Your Body. Kopi Senja Digital in Kopi Senja Digital."
- Kedua load berhasil; reload mempertahankan posisi scroll (kembali ke footer, bukan ke atas). Pada load kedua dua gambar hero dilaporkan gagal loading/decoding dalam pengecekan browser, tetapi halaman tetap tampil.

## 2. PETA SITUS

- Homepage: https://kopisenjadigital.example
- Halaman kedua yang dibuka: About — https://kopisenjadigital.example (judul: "About Kopi Senja Digital | Bioenergetic Health Technology Company")
- Navigasi header (sticky): kiri — WELLNESS, ENDURANCE, START HERE, LEARN; tengah — wordmark "Kopi Senja Digital"; kanan — SEARCH, ACTIVATE, ACCOUNT, Cart (0). Ada juga tautan "Skip to content".
- Tidak ada login gate dan tidak ada age gate. Tidak ada cookie banner yang terlihat.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar krem / off-white; teks hitam.
- Heading besar bergaya serif yang elegan; body dan navigasi bergaya sans polos kecil, huruf kapital.
- Bar pengumuman paling atas berwarna merah gelap.
- Seksi sale hero berwarna hitam.
- Strip pucat abu-abu; area footer berwarna hijau sage pucat.
- Tanda kuning terang kecil pada kotak kit putih.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar bergaya serif yang elegan; body dan teks navigasi bergaya sans polos kecil, huruf kapital.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Bar pengumuman merah gelap di paling atas, lalu navigasi utama (sticky) di atasnya.
- Homepage tersusun vertikal: bar pengumuman — navigasi — hero sale hitam (dengan video) — trust strip — kartu produk "Find the one that fits you." — manifesto scroll-reveal — "One sample, taken at home." (How it works) — "See what's causing imbalance…" (Results) — testimoni — marquee "Kopi Senja Digital SMARTER / RECOVER BETTER" + seksi Endurance — "A NOTE FROM JOSH" — "Not sure where to start?" — newsletter "Stay in tune." — footer.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage
1. Bar pengumuman (merah gelap): "Our only sale of the year.Every kit is 30% off through Monday at 11:59pm ET." + countdown "Ends in3d 16h 17m" + tautan "Apply 30% off"
2. Navigasi utama (sticky)
3. Hero sale (hitam): "BLACK FRIDAY TO CYBER MONDAY" — "Only sale of the year." — video ruang tamu Natal 1990-an — kode "ATTUNED30"
4. Trust strip: "Thousands of people helped" — "Hair and saliva, collected at home" — "No blood draw, no clinic" — "Results in about one week" — "SHOP THE SCANS"
5. Produk: "Find the one that fits you." — 3 kartu scan (Wellness $349 / Food & Supplement $89 / Endurance $299)
6. Manifesto (scroll-reveal, kata berubah abu-abu pucat → hitam)
7. How it works: "One sample, taken at home." — 01 / 02 / 03
8. Results: "See what's causing imbalance, and what to do next." — 01–04
9. Testimoni: "Thousands of scans and counting."
10. Marquee + seksi Endurance: "Kopi Senja Digital SMARTER ·" / "RECOVER BETTER ·" — "SIX PERFORMANCE SYSTEMS"
11. "A NOTE FROM JOSH" (founder)
12. "Not sure where to start?"
13. Newsletter: "Stay in tune."
14. Footer (kolom SCANS / LEARN / HELP / DISCLAIMER + "© 2026 Kopi Senja Digital, LLC")

### Halaman kedua — About (https://kopisenjadigital.example)
- "Your body already has the answers. We help you find them." — "Welcome to the data of you." — penjelasan bio-individuality — "How it works" (// THE PROCESS, 4 langkah) — "Kopi Senja Digital is founded with intention." (Josh Blatchford) — "ADVISORY BOARD" — reviews (5.0, 21 reviews) — "GET A SCAN" — disclaimer dan footer yang sama seperti homepage.

## 7. PER SECTION

### 7.1 Bar pengumuman (merah gelap, paling atas)
- Teks, verbatim: "Our only sale of the year.Every kit is 30% off through Monday at 11:59pm ET." [tidak ada spasi setelah "year." seperti ditampilkan]
- Countdown, verbatim: "Ends in3d 16h 17m" [tidak ada spasi setelah "in" seperti ditampilkan] — pada load kedua terbaca "Ends in3d 16h 13m". Nilai countdown BERUBAH seiring waktu (live) — lihat §8A No. 1.
- Tautan: "Apply 30% off".

### 7.2 Navigasi utama (sticky)
- Kiri: "WELLNESS", "ENDURANCE", "START HERE", "LEARN".
- Tengah: wordmark "Kopi Senja Digital".
- Kanan: "SEARCH", "ACTIVATE", "ACCOUNT", "Cart (0)".
- Tautan "Skip to content" juga ada.
- Hover WELLNESS membuka mega-menu besar (lihat §7.3). Hover WELLNESS dan "Shop the kits 30% off" memberi underline pada tautan (lihat §8A No. 4 — BELUM TERAMATI sebagai animasi).

### 7.3 Mega-menu WELLNESS (terbuka saat hover WELLNESS, 2×)
- Teks, verbatim: "WELLNESS" — "The Wellness Scan$349 →" — "Remedies →" — "Your report, explained →" — "See a sample report →" — "Six core systems, tested from a small hair and saliva sample you collect at home. The Wellness Scan" — "Find your scan" — "Activate your kit" — "The Wellness Scan → $349" — "Remedies →".
- Panel terbuka saat hover; gerakan slide/fade saat terbuka TIDAK teramati (lihat §8A No. 3 — BELUM TERAMATI).

### 7.4 Hero sale (hitam)
- Label: "BLACK FRIDAY TO CYBER MONDAY".
- Heading: "Only sale of the year."
- Teks: "Every Kopi Senja Digital kit is 30% off through Monday at 11:59pm ET."
- "Use code" "ATTUNED30" "at checkout".
- Tautan: "Shop the kits 30% off" dan "Play to win a free scan →".
- Teks: "Starting with the" "Food & Supplement Scan" "? It's $62.30 this week, and the full $89 still counts toward a Wellness or Endurance Scan within 14" [terpotong dalam ekstraksi; lanjutannya tidak tercatat — JANGAN dilengkapi].
- Video hero (autoplay, looping): "A 1990s Christmas living room: a vintage TV on a sideboard flips between a yellow 30% off every kit [cut off]" — deskripsi video terpotong dalam ekstraksi; isi pesan TV yang lain tidak tercatat.

### 7.5 Trust strip
- Teks, verbatim: "Thousands" "of people helped" — "Hair and saliva, collected at home" — "No blood draw, no clinic" — "Results in about one week" — "SHOP THE SCANS".

### 7.6 Produk — "Find the one that fits you."
- Heading: "Find the one that fits you."
- Subteks: "Results in about one week".
- Kartu 1 — "The Wellness Scan" — "THE FULL PICTURE" — "$349" — "For the full picture of how your body is doing." — "Six core systems, plus a practitioner consult and remedy recommendations. Or save 5% with a subscrip" [terpotong dalam ekstraksi] — Tombol: "Add to cart $349".
- Kartu 2 — "The Food & Supplement Scan" — "CREDITED IN FULL" — "$89" — "See which food groups and supplements are in balance for you." — "Up to six of your supplements. All $89 counts toward a Wellness or Endurance Scan within 14 days of" [terpotong dalam ekstraksi] — Tombol: "Add to cart $89".
- Kartu 3 — "The Endurance Scan" — "FOR ATHLETES" — "$299" — "For athletes who want to see what's happening underneath the training." — "Six performance systems, tested against the training load you're carrying. Or save 5% with a subscrip" [terpotong dalam ekstraksi] — Tombol: "Add to cart $299".
- Di bawah kartu: Heading "Not sure which one fits?" — "Answer a few quick questions and we'll point you to the right scan." — Tautan: "Take the quiz →" dan "Or start with $89 →".

### 7.7 Manifesto (scroll-reveal)
- Teks hasil ekstraksi (tanpa spasi, terpotong): "There'snouniversalblueprintforfeelingyourbest.Yourbodyhasitsownneeds,stressors,andstrengths.Througho" [ditampilkan tanpa spasi dalam ekstraksi; terpotong dalam ekstraksi].
- Bentuk terlihat di layar (dengan spasi normal, sampai titik potong): "There's no universal blueprint for feeling your best. Your body has its own needs, stressors, and strengths. Through" — kata terakhir lengkap yang tercatat adalah "Through"; lanjutannya tidak tercatat.
- Perilaku: kalimat muncul kata demi kata, berubah dari abu-abu pucat menjadi hitam saat masuk viewport saat scroll (lihat §8A No. 5).

### 7.8 How it works — "One sample, taken at home."
- Label: "HOW IT WORKS".
- Heading: "One sample, taken at home."
- "01" "Order the kit." — "02" "Collect at home." — "03" "Mail it back."
- Label: "THE PROCESS".
- Teks: "It arrives with everything you need and a prepaid return pouch." — "A small hair and saliva sample, then a short health form. Ten minutes, at your kitchen counter." — "Drop the pouch in the mail. Your report arrives in about one week."

### 7.9 Results — "See what's causing imbalance, and what to do next."
- Label: "YOUR RESULTS".
- Heading: "See what's causing imbalance, and what to do next."
- "01" "Each system, in balance or under stress" — "02" "What's adding to your load right now" — "03" "Your practitioner's notes and next steps" — "04" "A clear place to start".
- Tautan: "SEE A SAMPLE REPORT".
- Tautan: "Wellness →" "Endurance →" "Food & Supplement →".

### 7.10 Testimoni — "Thousands of scans and counting."
- Label: "IN THEIR WORDS".
- Heading: "Thousands of scans and counting."
- Teks: "What people send us after their results come in."
- Teks: "Kopi Senja Digital" "TEST, DON'T GUESS."
- Kutipan 1: "Seriously SO insightful - I'm blown away. So much going on in our bodies that affect us in myriad wa" [terpotong dalam ekstraksi] — "Sarah H."
- Kutipan 2: "I'm seriously BLOWN AWAY by this data." — "Cole. C."
- Kutipan 3: "Also, this is AMAZING. … I think you're massively under selling this product." — "Amanda R."
- Gambar: "Runners at night" (deskripsi gambar).

### 7.11 Marquee + seksi Endurance
- Marquee, verbatim: "Kopi Senja Digital SMARTER · Kopi Senja Digital SMARTER · Kopi Senja Digital SMARTER · Kopi Senja Digital SMARTER ·" dan "RECOVER BETTER · RECOVER BETTER · RECOVER BETTER · RECOVER BETTER ·" (teks berulang, bergulir horizontal — lihat §8A No. 7–8).
- Teks: "SIX PERFORMANCE SYSTEMS" — "Recovery" — "Energy production" — "Cardiovascular" — "Neuromuscular" — "Hydration & digestion" — "Inflammation".
- Teks: "THE ENDURANCE SCAN · $299" — "Six performance systems, tested against the training load you're carrying, so you can see where you'" [terpotong dalam ekstraksi].
- Tautan: "Shop the Endurance Scan $299".

### 7.12 Founder note — "A NOTE FROM JOSH"
- Label: "A NOTE FROM JOSH".
- Teks alt gambar: "Since day one, Kopi Senja Digital has been about listening to what's already inside us and leveraging those sig" [terpotong dalam ekstraksi].
- Gambar: "Josh Blatchford, founder of Kopi Senja Digital".
- Teks: "Stay in tune." — "Josh Blatchford, Founder".
- Heading: "Not sure where to start?" — "Take the quiz, or start with the $89 Food & Supplement Scan. If you want the full picture after, all" [terpotong dalam ekstraksi].
- Tautan: "Take the quiz →" dan "Start with $89 →".

### 7.13 Newsletter + footer
- Heading: "Stay in tune."
- Teks: "New scans and what we’re learning, from Josh and the team."
- Field: "Email address" — Tombol: "Sign up →".
- Teks: "By signing up, you agree to our" "Privacy Policy" ".".
- Kolom footer "SCANS": "The Wellness Scan" — "The Endurance Scan" — "The Food & Supplement Scan" — "Remedies" — "Find your scan".
- Kolom footer "LEARN": "Your report, explained" — "Science" — "About" — "Journal" — "FAQ".
- Kolom footer "HELP": "Activate your kit" — "Account" — "Manage your subscription" — "Contact" — "For practitioners".
- Kolom footer "DISCLAIMER": "These services are designed for educational purposes only and are not intended to serve as medical a" [terpotong dalam ekstraksi].
- Tautan: "Instagram" — "Accessibility mode".
- Teks: "© 2026 Kopi Senja Digital, LLC" — "Privacy Policy" — "Terms & Conditions" — "Refund Policy" — "Accessibility" — "Your Privacy Choices".

### 7.14 Halaman kedua — About (https://kopisenjadigital.example)
- Judul: "About Kopi Senja Digital | Bioenergetic Health Technology Company".
- Teks, verbatim: "Your body already has the answers. We help you find them." — "Welcome to the data of you." — "Our genetics, environments, diets, and lifestyles are unique to each of us, so what works for others may not work for you. Understanding and honoring this bio-individuality is where coming back into balance starts." — "We work with your body, supporting it back into balance or homeostasis, rather than blindly supplementing or using blanket protocols." — "The Kopi Senja Digital scans measure and analyze thousands of datapoints from your hair and saliva samples to help understand where your body is out of balance, and why. We then generate a list of holistic remedies tailored to your exact needs." — "Unexplained symptoms? The Kopi Senja Digital Scans can help with that." — "SEE THE SCIENCE".
- "How it works" — "// THE PROCESS": "01 Order your kit" — "Pick the scan that fits your goals and we'll ship your collection kit straight to your door." — "02 Collect your samples" — "A small hair and saliva sample, taken at home. Add any supplements you want tested and seal everything in the prepaid return pouch." — "03 We analyze your data" — "Your samples are tested against thousands of reference points to map where your body is stressed, adapting, or thriving." — "04 Get your results" — "A detailed report with system scores, action plans, and targeted recommendations built specifically for your body."
- Teks: "Kopi Senja Digital is founded with intention." — "Josh Blatchford, Kopi Senja Digital Founder & Lyme Warrior" — "I was spending nearly $30k/year on my health just to keep myself functioning before I found bioenergetic testing. This technology completely changed my life and my health, so now I’m sharing it with the world." — "READ JOSH'S STORY".
- Teks: "ADVISORY BOARD" — "Built with the best in health and performance." — Anggota: Alex Ostberg, MPH; Dominic Schlueter; Phil Franks; Erin Blatchford, RN, BSN, IHP; Jamie Lund (biografi seperti ditampilkan di halaman).
- Reviews: "5.0" — "Rated 5.0 out of 5 stars" — "Based on 21 reviews" — "100%would recommend these products" [tidak ada spasi seperti ditampilkan].
- Review-review menyebut produk dengan nama lamanya, contoh: "The information that the Ruti full body scan provides is beyond invaluable." dan "Ruti Saved Me Life. Literally." [sic — tulis persis].
- Teks: "Bioenergetic medicine is the future." — "The human body performs and feels its best when it finds its balance, or homeostasis. Find out exactly where your body is struggling so we can focus on gently supporting those areas back into balance." — "GET A SCAN".
- Disclaimer dan footer sama seperti homepage.

## 8. KOMPONEN & INTERAKSI

- Navigasi sticky di atas; tautan "Skip to content" ada.
- Mega-menu WELLNESS: terbuka saat hover WELLNESS (2× teramati); panel berisi tautan produk dan gambar. Gerakan buka (slide/fade) tidak teramati — panel tampil apa adanya.
- Hover tautan: underline muncul pada WELLNESS dan "Shop the kits 30% off" (2× masing-masing) — perubahan warna/garis saja, tanpa gerakan (lihat §8A No. 4).
- Countdown sale: berdetak per menit (bukan per detik) — nilai menit berubah dari 17m menjadi 13m selama ~4 menit observasi (lihat §8A No. 1). Countdown adalah nilai LIVE — build memakai JS countdown sungguhan, JANGAN hardcode nilai menitnya.
- Video hero: autoplay dan looping (ruang tamu Natal 1990-an, TV membalik pesan) — lihat §8A No. 2.
- Manifesto scroll-reveal: kata berubah abu-abu pucat → hitam kata demi kata saat scroll masuk viewport (lihat §8A No. 5).
- Section-section fade/slide saat scroll masuk viewport (lihat §8A No. 6).
- Marquee "Kopi Senja Digital SMARTER ·" dan "RECOVER BETTER ·": teks berulang bergulir horizontal, loop terus (lihat §8A No. 7–8).
- Tombol "Add to cart $349 / $89 / $299": perilaku klik tidak diuji saat observasi — tampil statis/inert di build.
- Tidak ada loading screen yang terlihat pada kedua load. Tidak ada counter angka lain selain countdown. Tidak ada autoplay carousel yang teramati.
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Countdown sale "Ends in 3d 16h 17m" berdetak turun per menit (teramati berubah 17m → 13m selama ~4 menit observasi; langkah per menit, bukan per detik) | Otomatis, bar pengumuman dan hero, saat load | Terverifikasi | tidak tercatat |
| 2 | Video hero ruang tamu Natal 1990-an, TV membalik pesan, lampu peri / garland di depan | Otomatis, hero, saat load | Terverifikasi | tidak tercatat |
| 3 | Mega-menu WELLNESS terbuka saat hover | Hover pada WELLNESS, navigasi atas | BELUM TERAMATI | tidak tercatat |
| 4 | Underline tautan saat hover | Hover pada WELLNESS dan "Shop the kits 30% off" | BELUM TERAMATI | tidak tercatat |
| 5 | Kata-kata manifesto abu-abu pucat → hitam, kata demi kata | Scroll, manifesto tengah halaman | Terverifikasi | tidak tercatat |
| 6 | Section-section fade/slide masuk | Scroll, seluruh homepage | Terverifikasi | tidak tercatat |
| 7 | Marquee "Kopi Senja Digital SMARTER ·", teks bergulir horizontal | Otomatis, seksi Endurance | Terverifikasi | tidak tercatat |
| 8 | Marquee "RECOVER BETTER ·", teks bergulir horizontal | Otomatis, seksi Endurance | Terverifikasi | tidak tercatat |
| 9 | Loading screen | Page load | BELUM TERAMATI | tidak tercatat |
| 10 | Counter angka (selain countdown) | Di mana pun di homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

- Load → bar pengumuman merah gelap (countdown live berdetak per menit) → navigasi sticky → hero sale hitam (video Natal autoplay/looping, kode ATTUNED30) → trust strip → kartu produk 3 scan → manifesto (kata abu-abu → hitam saat scroll) → How it works (01/02/03) → Results (01–04) → testimoni → marquee Kopi Senja Digital SMARTER / RECOVER BETTER + seksi Endurance → "A NOTE FROM JOSH" → "Not sure where to start?" → newsletter "Stay in tune." → footer.
- Reload mempertahankan posisi scroll (kembali ke footer, bukan ke atas).
- Halaman kedua: About (tautan LEARN / "About" di footer) — 4 langkah proses, founder, advisory board, reviews 5.0.
- Semua tombol di build inert kecuali mega-menu WELLNESS (terbuka saat hover, tanpa gerakan) dan countdown live (JS berdetak per menit).

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner yang terlihat pada kedua load.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada loading screen yang terlihat pada kedua load.
- Tidak ada counter angka lain selain countdown sale.
- Tidak ada autoplay carousel yang teramati.
- Tidak ada audio yang diputar di build (tidak ada tag audio, tidak ada autoplay suara).
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.

## 12. YANG BELUM PASTI

- Overlay chrome (HANYA di sini — TIDAK direplika di build):
  - Accessibility notice di paling atas: "Please note: This website includes an accessibility system. Press Control-F11 to adjust the website" / "Press enter for Accessibility for blind people who use screen readers" / "Press enter for Keyboard Navigation" / "Press enter for Accessibility menu".
  - Tombol chat bulat hitam ("Open chat") di kiri bawah.
  - Tombol mengambang "Open accessibility menu" / "Accessibility mode".
  - Tautan "Accessibility mode" di footer juga bagian dari sistem yang sama.
- Varian spasi hasil ekstraksi (dicatat apa adanya; build memakai versi terlihat dengan spasi normal):
  - "Our only sale of the year.Every kit is 30% off through Monday at 11:59pm ET." (seperti ditampilkan, tanpa spasi setelah "year.") — versi dengan spasi hanya ada di catatan ini, bukan di situs.
  - "Ends in3d 16h 17m" (ekstraksi, tanpa spasi setelah "in") vs "Ends in 3d 16h 17m" (terlihat).
  - "There'snouniversalblueprintforfeelingyourbest.Yourbodyhasitsownneeds,stressors,andstrengths.Througho" (ekstraksi, tanpa spasi, terpotong) vs "There's no universal blueprint for feeling your best. Your body has its own needs, stressors, and strengths. Through" (terlihat, sampai titik potong).
  - "100%would recommend these products" (tanpa spasi seperti ditampilkan).
- Semua kalimat yang terpotong dalam ekstraksi ("[cut off in extraction]") — lanjutannya tidak tercatat; JANGAN dilengkapi: deskripsi video hero ("flips between a yellow 30% off every kit"), "Starting with the Food & Supplement Scan … within 14", "Or save 5% with a subscrip" (2 kartu), "All $89 counts toward … within 14 days of", manifesto, kutipan Sarah H. ("in myriad wa"), "Six performance systems … where you'", "Take the quiz … If you want the full picture after, all", alt gambar Josh ("leveraging those sig"), disclaimer footer ("serve as medical a").
- Isi pesan TV dalam video hero selain "30% off every kit" tidak tercatat.
- Dua gambar hero dilaporkan gagal loading/decoding pada load kedua — apakah itu kegagalan lingkungan atau situs tidak dapat dipastikan; halaman tetap tampil.
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Nama produk di review-review halaman About masih "Ruti" ("Ruti Saved Me Life. Literally.", "The information that the Ruti full body scan provides is beyond invaluable.") sementara situs sekarang bernama "Kopi Senja Digital".
  - Nilai countdown berubah antar load (17m → 13m) karena countdown live — bukan kontradiksi, dicatat sebagai nilai live.
  - "Only sale of the year." (hero) vs "Our only sale of the year." (bar pengumuman) — keduanya seperti yang teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### 296 — Kopi Senja Digital

- Sumber: https://kopisenjadigital.example — dicek terminal 27 Nov 2026, homepage 242.972 byte, CSS 14 file (semua HTTP 200), total 336.671 karakter.
- Font: Plus Jakarta Sans (26×), 'Rhymes', Georgia, serif (18×), "neue-haas-grotesk-display" (16×), "garamond-premier-pro-display" (10×). File: PlusJakartaSans-Regular/Bold .woff2, RecklessNeue-Light/Italic .woff2, AwesomeSerif-LightExtraTall .woff2.
- Warna token: --color-foreground, --color-button, --color-button-text, --color-background, --color-link, --color-white, --color-yellow, --color-dark, --primary, --secondary. Hex tersering #000 (29×), #fff (22×), #000000 (9×), #333 (8×), #d4d4d4 (8×), #FBFE62 (kuning, 5×), #edebe6.
- Elemen utama / inline style: 7 inline style dengan transition-delay (0.05s, 0.15s, 0.25s, 0.0s, 0.3s, 0.6s, 0.9s) di HTML mentah. Mega-menu: `animateMenuOpen 0.3s ease-in-out` (2×) dan `animateMenuOpen var(--duration-default) ease` (tema Dawn). AOS (Animate On Scroll) dimuat: `aos@2.3.1/dist/aos.css` — tetapi TIDAK ADA atribut `data-aos` di HTML mentah, jadi tidak ada durasi AOS per-elemen yang terukur. Teks marquee "Kopi Senja Digital SMARTER ·" / "RECOVER BETTER ·" TIDAK ADA di HTML mentah (0 kemunculan) — seksi Endurance tidak termuat dalam HTML yang di-curl, jadi durasi marqueenya tidak terukur dari terminal.
- Durasi & easing (terukur):
  | Animasi / elemen | Nilai terminal |
  | Mega-menu (animateMenuOpen) | 0.3s ease-in-out (baris §8A No. 3 status BELUM — TIDAK diisi ke §8A) |
  | fadeInUp | .8s ease forwards |
  | ah-pulse / ah-dot | 2.4s ease-out infinite / 1.2s infinite |
  | spin / oke-spin | 1s linear infinite |
  | Skeleton (Shopify) | 4s |
  | Easing tersering | ease 77×, ease-in-out 18×, ease-out 16×, ease-in 13×, linear 15×; cubic-bezier(.455, .03, .515, .955) 3×, cubic-bezier(.25, .46, .45, .94) 3×, cubic-bezier(.55, .085, .68, .53) 3× |
- Layout & mobile: H1 `<h1>` tanpa class (2×). Bukan Tailwind. Breakpoint min-width 750px (28×), 990px (12×); max-width 580px (11×), 813px (12×). Radius tersering 20px (13×), 50% (10×), 100px (5×). Font-size tersering 14px (27×), 13px (20×), 12px (19×). `prefers-reduced-motion` 3×. Inline <style> 17 blok.
- Yang BELUM TERAMATI (tidak ada durasi terminal yang jelas milik baris §8A-nya): durasi countdown sale (JS, per menit — bukan CSS); durasi video hero Natal; durasi manifesto kata-per-kata (transition-delay inline 0.05–0.9s ada di HTML, tetapi tidak terikat jelas ke elemen manifesto); durasi fade/slide section; durasi marquee "Kopi Senja Digital SMARTER ·" / "RECOVER BETTER ·" (teks tidak ada di HTML mentah). TIDAK ADA perubahan §8A di situs ini.
