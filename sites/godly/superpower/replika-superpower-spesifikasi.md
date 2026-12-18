# SPESIFIKASI REPLIKA — Northcare (https://northcare.example)

- URL situs: https://northcare.example
- JENIS SITUS: Company profile / landing page + konten (blog, careers, FAQ, halaman produk) — banyak halaman.
- Tanggal observasi: 26 Nov 2026 (observasi live Agot).
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet.
- Sumber fakta tunggal: laporan inspeksi visual 26 Nov 2026. Tidak ada halaman yang dibuka ulang untuk build ini.

## 1. IDENTITAS

- Nama situs: Northcare
- URL: https://northcare.example
- Jenis situs: Company profile / landing page dengan membership kesehatan (tes darah + DNA), banyak halaman.
- Tanggal observasi: 26 Nov 2026.

## 2. PETA SITUS

Banyak halaman. Halaman utama: homepage. Halaman yang direplika (11 file):

| File replika | URL asli | Judul halaman |
|---|---|---|
| index.html | https://northcare.example | Northcare |
| biomarkers.html | https://northcare.example | What we test - Northcare |
| reviews.html | https://northcare.example | Northcare is changing lives |
| faqs.html | https://northcare.example | Membership FAQs |
| organizations.html | https://northcare.example | Proactive health, modernized for all \| Northcare for Organizations |
| how-it-works.html | https://northcare.example | How Northcare works |
| gift.html | https://northcare.example | Give the Gift of Health \| Northcare |
| manifesto.html | https://northcare.example | About |
| blog.html | https://northcare.example | Northcare Blog |
| careers.html | https://northcare.example | Careers \| Northcare |
| not-found.html | https://northcare.example (404) | 404 Page Not Found |

- Pricing TIDAK ada halaman khusus: https://northcare.example redirect ke homepage. Pricing adalah section homepage ("Northcare health membership"); link "Pricing" menuju index.html#membership. JANGAN buat pricing.html.
- Contact TIDAK ada halaman khusus: https://northcare.example mengembalikan 404. Contact hanya link mailto footer hello@northcare.example. JANGAN buat contact.html — buat not-found.html yang mereplikasi 404. Link Contact menuju not-found.html.
- Di balik login / checkout: https://northcare.example (Log in / Member Login) dan https://northcare.example — isinya tidak terverifikasi, hanya tautan.
- Hierarki: homepage → What we test, Reviews, FAQs, For Employers, How it works, Gift, Manifesto (About), Blog, Careers, 404.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):

- Latar utama: putih / off-white — #FFFFFF / #FAFAF7 (perkiraan visual).
- Teks utama: hitam / charcoal gelap — #111111 / #1A1A1A (perkiraan visual).
- Teks sekunder: abu-abu — #6B6B6B (perkiraan visual).
- Header pil: gelap (charcoal / hitam) — #111111 (perkiraan visual), teks putih di dalamnya.
- Aksen: teal / hijau gelap khas kesehatan — #0E5A4A (perkiraan visual), dipakai pada tombol dan tautan aksen.
- Aksen sale / marquee: latar gelap dengan teks terang; harga coret ($199, $498) memakai coretan.
- Garis pemisah: abu-abu terang — #E5E5E0 (perkiraan visual).
- Kartu: putih dengan border tipis abu-abu terang dan radius sedang.

## 4. TIPOGRAFI

- Font display (judul besar / H1): sans-serif grotesque, medium–bold (teramati), ukuran besar, rata kiri (hero) / rata tengah pada beberapa section.
- Font isi: sans-serif, regular, ukuran isi normal, line-height longgar.
- Font label / eyebrow: sans-serif, huruf kecil, tracking lebar pada beberapa label (mis. "SOMETHING WENT WRONG" di 404).
- Berat font: tidak ditebak berat pastinya — medium (teramati) untuk judul, regular untuk isi.
- Alignment: hero rata kiri; banyak section rata tengah; footer rata kiri.

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum (perkiraan visual ~1200 px), padding sisi.
- Header berupa pil gelap (rounded penuh) dengan logo "Northcare" di tengah, menu di kiri/kanan.
- Announcement bar di atas header.
- Section demi section dari atas ke bawah, jarak antar-section besar, garis pemisah tipis di beberapa tempat.
- Radius sudut: besar pada pil header dan tombol (pill), sedang pada kartu.
- Footer gelap/terang dengan beberapa kolom tautan, blok newsletter, kode QR, dan bar bawah legal.

## 6. URUTAN SECTION PER HALAMAN

### index.html (homepage)
1. Announcement bar: "Black Friday: Northcare membership now $179 $199" ($199 dicoret)
2. Header (pil gelap, logo "Northcare" di tengah)
3. Hero: H1 "Get your blood + genome done right", subtext, CTA "Claim your discount" dan "Explore the full biomarker list", baris "Get $199 off the Blood + Genome Bundle", "HSA/FSA eligible", "4.6 on Trustpilot · 64,000+ members", tab 01–04
4. Marquee: "Black Friday Sale • Blood + Genome Bundle $299 • Membership $179 $199 • Up to 40% off" (berulang)
5. "Built by the world's top doctors and scientists" — logo/nama institusi
6. "How it works" — 4 langkah
7. Area membership/protokol: "Get a personalized health protocol" dan "Every membership starts with 100+ biomarkers"
8. "Your membership includes so much more." / "What could cost $10,000 is now $179"
9. "Led by doctors with 40 years of clinical experience." — Medical Advisory Board
10. "Changing outcomes and lives across the nation" — carousel testimoni "1 / 5"
11. "Used by athletes, doctors, and members just like you" — kartu sosial, tombol "Open Video"
12. Galeri "Northcare membership gallery" ("1 of 6", tombol "Show image 1–7")
13. "Northcare health membership" — pricing (section, radio Bloodwork+Genome terpilih)
14. Statistik: "60% found something a doctor missed", "93% rated it more useful than their checkup", "77% found something new in their results"
15. Accordion FAQ homepage (5 pertanyaan, terlipat)
16. "Health is your Northcare" — "Cancel anytime", "HSA/FSA eligible", "Results within a week", tombol "Start testing" / "See what we test"
17. Footer (newsletter, kolom, bar bawah)
18. Cookie banner, pop-up holiday, tombol "Chat with us", modal tersembunyi (lihat §8)

### biomarkers.html
1. Header + announcement bar (sama)
2. Marquee atas: "SEX HORMONES / METABOLIC HEALTH / HEART HEALTH / LIVER HEALTH / CANCER RISK / WEIGHT LOSS" (berulang ×3)
3. H1 "What we test"
4. Field pencarian "Search biomarkers"; filter "Baseline (103)" terpilih
5. Kategori dengan jumlah: Brain 4, DNA 2, Energy 5, Gut 5, Heart 27, Immune 15, Inflammation 15, Kidney 16, Liver 16, Metabolic 35, Nutrients 19, Sex hormones 9, Thyroid 9
6. "1.75M+ results" dan "4.6/5 Trustpilot"
7. Footer

### reviews.html
1. Header; H1 "Northcare is changing lives"; "4.6/5" (jumlah review persis tidak tercatat)
2. Filter: All Stories, Hormones, Heart, Metabolism, Inflammation, Sleep & Energy, Aging
3. Statistik hasil 78% / 62% / 49% (counter 0→78, 0→62, 0→49)
4. Kartu cerita member, sebagian bertanda "Open Video", sebagian kartu gaya audio dengan "0:36"
5. Footer

### faqs.html
1. Header; H1 "FAQs"
2. Kategori: Membership (6), Lab Testing (4), Concierge Team (3), Payments (4), Marketplace (3), Privacy & Security (2) = 22 pertanyaan, semua terlipat (jawaban tidak dibuka)
3. Footer

### organizations.html
1. Header; H1 "Give your team control over their health"
2. Subtext tentang memberi karyawan "100+ biomarker testing, DNA insights and a personalized health plan"
3. Tombol "Book a demo" dan "Get started"; tidak ada harga yang terlihat
4. Footer

### how-it-works.html
1. Header; H1 "How it works"; subtext "Book your labs in 15 min, and test 100+ labs from one blood draw. Get your results within a week."
2. 3 langkah: "Book your lab test", "Understand your results", "Take action"
3. Tabel perbandingan Standard physical vs Northcare membership
4. Statistik hasil 78% / 62% / 49%
5. Kartu membership "$199 /year*", "$0.55 / day", "Results in 10 days or less", "2,000+ labs nationwide"
6. Accordion FAQ (9 pertanyaan)
7. Footer

### gift.html
1. Header (CTA header di halaman ini berbunyi "Get started", bukan "Become a member")
2. H1 "Give the gift of health"; tombol "Gift Northcare" (berulang); "Digital gift membership delivered instantly"
3. "What Northcare offers"
4. "The complete picture of your biological health" (Heart/Liver/Kidney/Sex Hormones/Nutrients/Thyroid, masing-masing 19 biomarker)
5. "Transforming 150,000+ lives and counting" (carousel testimoni "1 / 5")
6. "Designed by the world's leading physicians and scientists"
7. "The most meaningful gift you'll give"
8. Tidak ada jumlah harga yang terlihat di halaman ini (tidak tercatat)
9. Footer

### manifesto.html (About)
1. Header; H1 "The human story is one of progress, but the story has yet to see what happens when humans themselves progress."
2. Teks manifesto termasuk "We believe health is a story of progress.", "The average person lives 77 years, but only 65 of those are healthy.", "Our mission is to unlock the potential in all of us."
3. Konten founder/tim dan elemen "Get your baseline" / "Join our newsletter" (tidak diinteraksi)
4. Footer

### blog.html
1. Header; H1 "Expand your health intelligence"; label "Northcare library"
2. Kategori: All, Longevity, Supplements, Nutrition, Exercise, Sleep, Lab Testing, DNA, Featured
3. Artikel yang tercantum (8 terverifikasi): "What Is a Healthy Weight for a Woman?", "Why You Should Be Paying More Attention to Your Gut Microbiome", "Metabolism Explained: A Doctor's Guide…", "How to Live Longer…", "Understanding LDL Cholesterol…", "What Does C-Reactive Protein Mean?…", "The Definitive Guide to Lab Testing", "How to Live to 100:…" (jumlah artikel persis tidak tercatat; tanggal Agt–Nov 2025 terlihat)
4. Footer

### careers.html
1. Header; heading teratas level 2: "Our mission is to extend & enhance human life." (Tidak ada H1 yang teramati)
2. "Open roles (29)" dengan filter Department/Location
3. Peran di departemen: Engineering, Growth, Product & Design, Data Science, Health, People, Clinical, Operations, Strategy & Finance, Support (nama peran tidak tercatat — jangan dikarang)
4. Benefit termasuk "2k health credits" dan akses lab; kontak hello@northcare.example; kantor "140 New Montgomery St, San Francisco" (kode pos/state lengkap tidak tercatat)
5. Tidak ada gaji yang terlihat (tidak tercatat)
6. Footer

### not-found.html (404)
1. Header; eyebrow "SOMETHING WENT WRONG"; H1 "This page isn't available"; tombol "Back to main page"
2. Footer

## 7. PER SECTION

### 7.1 Homepage — announcement bar
- Teks persis: "Black Friday: Northcare membership now $179 $199" — $199 dicoret.

### 7.2 Header (semua halaman)
- Pil gelap, logo "Northcare" di tengah.
- Menu: What we test (/biomarkers), Reviews (/reviews), FAQs (/faqs), For Employers (/organizations).
- "Log in" → https://northcare.example "Become a member" → https://northcare.example
- Tombol menu 9-dot (tujuan tidak tercatat — tidak diklik).
- Di halaman Gift, CTA header berbunyi "Get started", bukan "Become a member".

### 7.3 Hero homepage
- H1: "Get your blood + genome done right"
- Subtext: "Understand your body with 100+ biomarkers and DNA tests, a personalized protocol and doctor-led care — all in one membership."
- Baris di atas CTA: "Get $199 off the Blood + Genome Bundle"
- CTA: "Claim your discount" dan "Explore the full biomarker list"
- "HSA/FSA eligible" dan "4.6 on Trustpilot · 64,000+ members"
- Empat tab: "01 One plan, every answer", "02 All your health data", "03 Your personal health protocol", "04 Doctor-led care, on demand" (tab 01 aktif di tampilan pertama, tab 02 di tampilan berikutnya).

### 7.4 Marquee homepage
- Teks berulang: "Black Friday Sale • Blood + Genome Bundle $299 • Membership $179 $199 • Up to 40% off"

### 7.5 "Built by the world's top doctors and scientists"
- Logo/nama: Stanford Medicine, Northwestern Medicine, Cleveland Clinic, Mayo Clinic, Mount Sinai, Harvard T.H. Chan, UCLA Health (plus wordmark Stanford kedua).

### 7.6 "How it works" (homepage)
- 4 langkah: "Book your lab test", "Get a clear picture of your health", "Know exactly what to do", "Track your progress" (dengan link "Explore the full biomarker list").

### 7.7 Area membership / protokol
- Heading: "Get a personalized health protocol" dan "Every membership starts with 100+ biomarkers" (keduanya terlihat di area ini; urutan relatif persisnya tidak tercatat).
- Link protokol: "Test 100+ biomarkers", "Unlock 650+ DNA insights", "Get a protocol built for you", "Access your data anytime", "Take action", plus link "Book a free consultation".

### 7.8 "Your membership includes so much more."
- Sub-heading: "What could cost $10,000 is now $179"
- Termasuk: 100+ biomarker lab test, DNA test, biological age + 17 health scores, personalized action plan, Northcare AI + on-demand care team, 2,000+ labs nationwide.

### 7.9 "Led by doctors with 40 years of clinical experience."
- Medical Advisory Board: Dr. Leigh Erin Connealy, MD; Dr. Alex J. Tatem, MD; Dr. Robert Lufkin; Dr. Abe Malkin (dengan link "Learn more").

### 7.10 "Changing outcomes and lives across the nation"
- Carousel testimoni "1 / 5", kartu digandakan ×3 (loop), mis. "Camelia, 29", "Thach, 37", "Carissa, 38", "Teva, 28 and Cole, 29", "Joel, 55".

### 7.11 "Used by athletes, doctors, and members just like you"
- Kartu gaya sosial dengan tombol "Open Video" dan handle "@healthwithjake", "@drwillcole", "@biohackingbrittany", "@andrewstevenwallace".

### 7.12 Galeri "Northcare membership gallery"
- "1 of 6", tombol "Show image 1–7".

### 7.13 Pricing — "Northcare health membership" (section homepage, BUKAN halaman)
- Pilihan radio (Bloodwork+Genome terpilih) dengan tombol "Claim your discount" dan "Explore the full biomarker list", plus "Add DNA results to your membership for $120".
- Matriks persis (semua "$", kode mata uang tidak tercatat — halaman hanya menyatakan simbol "$"):
  - Bloodwork+Genome — $299/yr, dulu $498, "Save $199", $0.82/day
  - Membership only — $179/yr, dulu $199, "Save $20", $0.49/day
  - Harga membership penuh (non-sale) — $199/year, $0.55/day (ditampilkan di halaman How it works dan sebagai $199 dicoret di announcement bar)
- TIDAK ada harga bulanan — jangan dikarang.
- Footnote: "*Pricing may vary for members in New York and New Jersey" (homepage dan halaman How it works).

### 7.14 Statistik homepage
- "60% found something a doctor missed", "93% rated it more useful than their checkup", "77% found something new in their results" ("Northcare member survey, 90 days post action plan (n=143).")

### 7.15 Accordion FAQ homepage
- 5 pertanyaan, terlipat: "What's included in a Northcare membership?", "How does the Northcare membership work?", "Can I cancel anytime?", "How often should I test?", "When will I get my results?" (jawaban tidak dibuka — replika sebagai accordion terlipat dengan jawaban placeholder "tidak tercatat").

### 7.16 "Health is your Northcare"
- "Cancel anytime", "HSA/FSA eligible", "Results within a week" dan tombol "Start testing" / "See what we test".

### 7.17 Footer (semua halaman)
- Blok newsletter: "Not sure where to start? Sign up to receive the Northcare Code: a free guide to understanding your health and the systems that matter most." Field "Your email", tombol "Sign up" (tidak diisi).
- Kode QR dan badge "Download on the App Store" (Google Play tidak tercatat).
- "Ask AI about Northcare" — di homepage lima tombol ikon tanpa label; di halaman lain link yang sama bernama "Ask Claude", "Ask Gemini", "Ask Grok", "Ask ChatGPT", "Ask Perplexity" (tujuan tidak tercatat — tidak dibuka; replika sebagai link berlabel dengan href "#").
- Kolom footer: Northcare — How it works (/how-it-works), What we test, Member Login (northcare.example), Gift Northcare (/gift), Reviews; Company — Our Why (/manifesto), Northcare Labs (https://northcare.example eksternal), Contact Us (mailto:hello@northcare.example), Careers (/careers), Blog (/blog), FAQs; Compare — Function Health (/biomarker-testing-companies/superpower-vs-function-health), Mito Health, InsideTracker; Partnerships — For Creators, For Partners, For Employers; Connect — Twitter / X, Instagram, LinkedIn; Clinical & Research — "Rethinking Prostate Cancer Screening", "The Tanning Iceberg", "Thyroid Biomarkers", "DNA Biomarkers", "Body Composition Biomarkers", "Liver Health Biomarkers", "Energy Biomarkers", "Immune System Biomarker", "The Complete Guide to Biomarker Testing".
- Bar bawah: Terms, Privacy policy, Membership Agreement, Cookie preferences; "We are LegitScript Certified"; copyright "2026 Northcare Health, Inc. All rights reserved".
- Detail kontak: hello@northcare.example saja — tidak ada nomor telepon, tidak ada alamat pos di homepage (tidak tercatat).

### 7.18 Harga / mata uang (semua halaman)
- Semua jumlah memakai "$" (kode mata uang tidak tercatat).
- Harga yang dilabeli: homepage — $179 (membership, sale), $199 (dicoret harga penuh), $299/yr (Blood + Genome Bundle), $498 (dicoret), penghematan $199, $179/yr, $199 dicoret, penghematan $20, $120 (Add DNA), $0.82/day, $0.49/day, $0.55/day; announcement bar $179 / $199; pop-up holiday "Get $199 off the Blood + Genome Bundle" (diskon, bukan harga); How it works — $199/year, $0.55/day; strip modal di setiap halaman — "$0.55/day" dan "Get a complimentary follow-up test ($99)" ($99 adalah nilai benefit gratis yang dinyatakan, bukan tagihan).
- STATISTIK / CONTOH (bukan harga yang ditagih): "$10,000" di "What could cost $10,000 is now $179" dan "$10k – $100k" untuk klinik concierge (FAQ How it works); Careers "2k health credits" (benefit karyawan).
- Tidak ada jumlah yang terlihat di: Biomarkers, Reviews, FAQs, Organizations, Blog, Manifesto, Gift, Careers (selain benefit 2k credits), atau halaman 404.

### 7.19 Halaman lain — ringkasan per halaman
- Lihat §6 untuk urutan section tiap halaman; semua teks, angka, dan nama di §6/§7 adalah verbatim dari laporan.

## 8. KOMPONEN & INTERAKSI

- Tab hero 01–04: rotasi otomatis (tab aktif berubah 01→02 tanpa klik) + klik manual.
- Marquee: dua marquee (homepage bawah, Biomarkers atas), berulang.
- Carousel testimoni: indikator "1 / 5", kartu digandakan ×3 (loop).
- Galeri: "1 of 6", tombol "Show image 1–7".
- Counter Reviews: 0→78, 0→62, 0→49 (dinyatakan di teks aksesibilitas halaman sendiri); angka yang sama muncul sebagai teks statis di How it works.
- Fade-in saat load: heading Manifesto, Reviews, How it works muncul abu-abu sangat terang lalu kontras penuh.
- Accordion FAQ: homepage 5, How it works 9, FAQs 22 — semua terlipat saat pertama dimuat; jawaban FAQ homepage dan FAQs tidak dibuka saat observasi.
- Pricing radio: Bloodwork+Genome terpilih.
- Cookie banner (kiri bawah, setiap halaman): body "By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information." Tombol "Accept" dan "More information" (link "Privacy Policy"). Replika banner dengan tombol yang menutup banner (jangan auto-terima).
- Pop-up holiday (kanan bawah, homepage): label "Holiday offer"; heading "Get $199 off the Blood + Genome Bundle"; body "Discover 200+ insights about your health and a clear plan for what to do next"; tombol "Claim my discount"; tutup "×". Replika sebagai pop-up yang bisa ditutup.
- Modal "New member benefit": hadir di struktur halaman setiap halaman (dua salinan di DOM, dengan daftar opsi sedikit berbeda) — heading "Get a complimentary follow-up test ($99)", body "To claim, tell us what brings you here", opsi "Low energy or ongoing fatigue", "Weight or metabolism concerns", "Sleep, mood, or trouble focusing", "Disease prevention or longevity" / "Family history or future health risks", "Other, or just exploring" / "Something else", plus "Results in 5-10 days", "$0.55/day", "HSA/FSA eligible" dan tombol "Close modal". Modal itu TIDAK terlihat terbuka sebagai overlay di screenshot mana pun, jadi trigger/timing-nya tidak tercatat — replika sebagai modal yang TIDAK auto-muncul (hanya markup tersembunyi + catatan jujur di spesifikasi).
- Tombol "Chat with us" (kanan bawah, setiap halaman, badge notifikasi "1") — tidak diklik; isinya tidak tercatat; replika sebagai tombol statis berlabel.
- "Open Video": tombol generik (8 homepage, 1 How it works, 18 Reviews); tidak ada yang diklik; playback, autoplay, durasi tidak tercatat — replika tombol sebagai panel berlabel (bukan video). Di Reviews, beberapa kartu adalah kartu gaya audio dengan waveform dan teks "0:36" — "0:36" itu teks yang terlihat di kartu, bukan durasi video yang terverifikasi.
- "Ask AI about Northcare": lima tombol ikon tanpa label (homepage); di halaman lain bernama "Ask Claude", "Ask Gemini", "Ask Grok", "Ask ChatGPT", "Ask Perplexity" (tujuan tidak tercatat — tidak dibuka; replika sebagai link berlabel dengan href "#").
- Form (tidak ada yang diisi/dikirim): "Email Form" footer — field "Your email" (wajib), tombol "Sign up"; pencarian Biomarkers — field "Search biomarkers"; filter Department/Location Careers (tidak dipakai).

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee bawah homepage — "Black Friday Sale • Blood + Genome Bundle $299 • Membership $179 $199 • Up to 40% off" berulang | Otomatis saat halaman dimuat | Teks berjalan berulang secara horizontal | 45 detik, linear, infinite | V |
| 2 | Marquee atas halaman Biomarkers — kategori biomarker ("SEX HORMONES / METABOLIC HEALTH / HEART HEALTH / LIVER HEALTH / CANCER RISK / WEIGHT LOSS") berulang ×3 | Otomatis saat halaman dimuat | Teks berjalan berulang secara horizontal | tidak tercatat | V |
| 3 | Rotasi otomatis tab hero 01–04 | Otomatis, tanpa klik | Tab aktif berubah dari 01 ke 02 antar tampilan; replika memakai interval 5 detik sebagai pilihan build yang diungkap | tidak tercatat | V |
| 4 | Carousel testimoni (homepage, Gift, Reviews) — kartu digandakan ×3 dalam loop, indikator "1 / 5" | Otomatis | Kartu bergeser dalam loop; replika memakai interval 6 detik sebagai pilihan build yang diungkap | 8000ms per slide, transisi 750ms | V |
| 5 | Galeri "Northcare membership gallery" — "1 of 6", tombol "Show image 1–7" | Otomatis / klik tombol "Show image" | Gambar galeri berganti, penanda "1 of 6" berubah | tidak tercatat | V |
| 6 | Counter halaman Reviews — angka menghitung dari 0 ke 78, 0 ke 62, 0 ke 49 (dinyatakan di teks aksesibilitas halaman sendiri) | Saat masuk viewport / load | Angka naik dari 0 ke 78 / 62 / 49 | tidak tercatat | V |
| 7 | Fade-in saat load — heading di Manifesto, Reviews, dan How it works pertama muncul abu-abu sangat terang lalu kontras penuh | Load halaman | Heading memudar dari abu-abu sangat terang ke kontras penuh | tidak tercatat | V |
| 8 | Tab hero 01–04 — klik tab | Klik tab | Tab yang diklik menjadi aktif dan konten hero berganti | tidak tercatat | B |
| 9 | Carousel testimoni — navigasi manual | Klik kontrol carousel | Kartu testimoni bergeser ke kartu berikutnya / sebelumnya | tidak tercatat | B |
| 10 | Galeri — tombol "Show image 1–7" | Klik tombol | Menampilkan gambar galeri yang dipilih | tidak tercatat | B |
| 11 | Accordion FAQ homepage (5 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka / tertutup; semua terlipat saat pertama dimuat | tidak tercatat | B |
| 12 | Accordion FAQ halaman How it works (9 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka / tertutup | tidak tercatat | B |
| 13 | Accordion halaman FAQs (22 pertanyaan, 6 kategori) | Klik pertanyaan | Pertanyaan terbuka / tertutup; semua terlipat saat pertama dimuat | tidak tercatat | B |
| 14 | Pilihan radio pricing — Bloodwork+Genome terpilih | Klik opsi radio | Opsi yang diklik menjadi terpilih | tidak tercatat | B |
| 15 | Cookie banner (kiri bawah, setiap halaman) — tombol "Accept" dan "More information" | Klik "Accept" | Banner tertutup (tidak auto-terima) | tidak tercatat | B |
| 16 | Pop-up holiday (kanan bawah, homepage) — tombol "Claim my discount" dan tutup "×" | Klik "×" | Pop-up tertutup | tidak tercatat | B |
| 17 | Tombol "Open Video" (8 di homepage, 1 di How it works, 18 di Reviews) | Klik tombol | Membuka panel berlabel (bukan video); playback, autoplay, dan durasi tidak tercatat | tidak tercatat | B |
| 18 | Filter / pencarian — "Search biomarkers", filter kategori Reviews, kategori Blog, filter Department/Location Careers | Ketik / klik filter | Isi daftar berubah mengikuti filter (tidak diisi / tidak dipakai saat observasi) | tidak tercatat | B |
| 19 | Tombol "Chat with us" (kanan bawah, setiap halaman, badge notifikasi "1") | Klik tombol | Replika sebagai tombol statis berlabel; isi chat tidak tercatat | tidak tercatat | B |
| 20 | Modal "New member benefit" — "Get a complimentary follow-up test ($99)" | Pemicu tidak tercatat | Modal TIDAK terlihat terbuka sebagai overlay di screenshot mana pun; replika hanya markup tersembunyi, tidak auto-muncul | tidak tercatat | X |
| 21 | Loader / preloader | Load halaman | TIDAK terlihat di 12 halaman yang dibuka; setiap halaman langsung memuat ke kontennya; tidak ada preloader | tidak tercatat | X |
| 22 | Video autoplay / elemen `<video>` | Load halaman / klik play | TIDAK ada elemen `<video>` yang terlihat di konten halaman mana pun, dan tidak ada video yang autoplay | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 15 gerakan/elemen.

## 9. ALUR

- Jelajah situs: header/footer → homepage / What we test / Reviews / FAQs / For Employers / How it works / Gift / Manifesto / Blog / Careers / 404.
- Membership: hero "Claim your discount" → checkout (https://northcare.example) — checkout tidak dibuka, tidak direplika isinya.
- Log in: "Log in" / "Member Login" → https://northcare.example — di balik login, tidak direplika isinya.
- Pricing: pilih radio (Bloodwork+Genome terpilih) → "Claim your discount"; "Add DNA results to your membership for $120".
- Newsletter footer: isi "Your email" → klik "Sign up" — tidak diisi/dikirim saat observasi; di replika tidak dikirim.
- Pencarian Biomarkers: ketik di "Search biomarkers" — tidak diisi saat observasi.
- Cookie banner: klik "Accept" untuk menutup (jangan auto-terima). Pop-up holiday: klik "×" untuk menutup.
- Tidak ada alur keranjang/checkout/pembelian yang diselesaikan; tidak ada transaksi sungguhan.

## 10. RESPONSIF

- Hanya desktop yang teramati. Layout mobile (dan tablet) tidak terverifikasi — jangan ditebak; replika memakai layout responsif dasar (container menyempit, grid menjadi satu kolom) tanpa mengklaim sama dengan mobile asli.
- Bagian yang belum terverifikasi: semua perilaku mobile/tablet.

## 11. YANG TIDAK ADA

- TIDAK ada preloader / loader (12 halaman langsung memuat ke konten).
- TIDAK ada elemen `<video>` dan tidak ada video autoplay di halaman mana pun.
- TIDAK ada halaman pricing khusus (redirect ke homepage) — jangan buat pricing.html.
- TIDAK ada halaman contact khusus (404) — jangan buat contact.html.
- TIDAK ada harga bulanan.
- TIDAK ada nomor telepon atau alamat pos di homepage.
- TIDAK ada badge Google Play di footer (hanya "Download on the App Store" yang tercatat).
- TIDAK ada gaji yang terlihat di Careers.
- TIDAK ada jumlah harga yang terlihat di Biomarkers, Reviews, FAQs, Organizations, Blog, Manifesto, Gift, Careers (selain benefit 2k credits), atau 404.

## 12. YANG BELUM PASTI

- Durasi semua animasi, marquee, carousel, dan rotasi tab hero.
- Layout mobile (hanya desktop yang teramati).
- Apa pun di balik sign-in (northcare.example) atau checkout (/checkout).
- Semua link yang tidak dibuka; semua kontrol yang tidak diklik (tombol menu 9-dot, tombol "Open Video", accordion FAQ, opsi radio pricing, "Claim my discount", widget chat, tombol cookie, link "Ask AI").
- Teks terpotong; pemetaan persis tiap tarif harian ke kartu pricing-nya di luar kedekatan yang dilaporkan.
- Trigger/timing untuk modal "$99 follow-up test".
- Alamat kantor lengkap di luar "140 New Montgomery St, San Francisco".
- Jumlah artikel blog persis (tidak tercatat); jumlah review persis di Reviews (tidak tercatat); nama peran di Careers (tidak tercatat); judul 22 pertanyaan FAQ satu per satu (tidak tercatat); jawaban FAQ (tidak dibuka).
- Urutan relatif persis "Get a personalized health protocol" vs "Every membership starts with 100+ biomarkers".
- Foto asli diganti panel placeholder berlabel di replika (foto berhak cipta tidak disalin).
