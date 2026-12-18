# SPESIFIKASI REPLIKA — Alder Health Craft

- URL: https://alderhealthcraft.example
- Jenis situs: Company profile / landing page kesehatan mental, banyak halaman (mental health coaching & therapy, in-network, via dokter)
- Nomor: #59, batch 12, proyek 2145 template
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch12-2026-11-26.md`, bagian "## Alder Health Craft"
- Tanggal observasi: Kamis 26 Nov 2026, ~08:18–08:28 +03 (Asia/Riyadh), browser desktop (viewport 1919×998), observasi live oleh Agot
- Tidak ada pembelian, sign-in, atau pengisian form. Tidak ada tombol consent/cookie yang diklik.
- Hex di bawah ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.
- Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.

## 1. IDENTITAS

- Nama situs: Alder Health Craft
- URL: https://alderhealthcraft.example
- Jenis situs: Company profile / landing page banyak halaman — layanan kesehatan mental (virtual, evidence-based mental health coaching and therapy), tersedia melalui dokter (in-network).
- Judul tab homepage: "Alder Health Craft"
- Tanggal observasi: Kamis 26 Nov 2026, ~08:18–08:28 +03, browser desktop, observasi live oleh Agot.
- Skema warna keseluruhan: gradient kuning pucat / emas, heading serif hitam, kartu cream.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru:

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | / | index.html |
| How It Works | /how-it-works | how-it-works.html |
| Services | /services | services.html |
| Provider highlights | /providers/provider-highlights | provider-highlights.html |
| Partner With Us | /partner-with-us | partner-with-us.html |
| Patient Testimonials | /patient-testimonials | patient-testimonials.html |
| Contact Us | /contact-us | contact-us.html |
| Halaman 404 | /providers dan /book-an-appointment (keduanya 404) | not-found.html |
| Halaman tidak teramati | — | not-observed.html |

- Catatan: URL tebakan /providers menghasilkan "Page Not Found"; link provider yang benar adalah /providers/provider-highlights.
- Setiap link "GET STARTED" mengarah ke /book-an-appointment — path itu 404 di situs asli; di replika mengarah ke not-found.html.
- Patient Portal mengarah ke https://alderhealthcraft.example yang dialihkan ke https://alderhealthcraft.example (judul "Account - Login | Alder Health Craft", H1 "Sign-in"). Tidak ada yang diakses di balik sign-in; di replika, tautan Patient Portal mengarah ke not-observed.html dengan catatan jujur.
- Privacy Policy dan Terms of Service: tidak ada halaman terpisah yang tercapai — link footer keduanya href="#" (placeholder mati). Di replika keduanya href="#" dan TIDAK dibuat halamannya.
- TIDAK ada halaman Pricing, About, atau Blog di nav atau footer.

## 3. PALET WARNA

Semua hex adalah perkiraan visual dari screenshot.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Kuning pucat (latar preloader, latar 404, gradient hero) | #FDF3D0 / #FBEEC0 | Latar penuh layar preloader, latar halaman 404, gradient homepage |
| Emas / kuning lembut (gradient) | #F5D67A | Gradient kuning pucat / emas di homepage |
| Cream (bar pil header, kartu) | #FFF8E7 / #FDF6E3 | Bar pil header mengambang, kartu-kartu isi |
| Hitam (heading serif, teks preloader) | #111111 | Heading serif, teks preloader "More Good Days Ahead..." |
| Abu-abu gelap (teks isi) | #444444 | Teks isi / subtext |
| Kuning tombol (tombol aksi, mis. SCHEDULE A CALL) | #F2C94C | Tombol kuning di form partner |

## 4. TIPOGRAFI

- Font display / heading: serif (tampak seperti serif klasik), hitam, ukuran besar untuk H1 dan wordmark raksasa "Alder Health Craft".
- Font isi: sans-serif, regular, ukuran sedang.
- Font label / tombol: sans-serif, huruf kapital semua untuk tombol ("LEARN MORE", "BOOK NOW", "GET STARTED", "SCHEDULE A CALL") dan label langkah ("STEP 01").
- Berat font: tidak diukur secara pasti — heading serif tampak regular/medium, bukan extra-bold; jangan dibuat extra-bold.
- Alignment: hero rata kiri (wordmark "Alder Health Craft" di samping H1); sebagian section rata tengah (judul section); teks isi rata kiri.
- Wordmark raksasa "Alder Health Craft" di hero dan di bawah footer, huruf serif hitam.

## 5. LAYOUT UMUM

- Layout desktop (viewport 1919×998); layout mobile tidak tercatat.
- Header: bar pil mengambang warna cream, logo sunburst di kiri, tanpa teks wordmark di header.
- Container isi dengan padding sisi; section berjarak lega; kartu cream dengan sudut membulat (radius sedang, perkiraan visual).
- Garis pemisah tipis antar section tidak tercatat secara pasti — jangan ditambah berlebihan.
- Footer: blok newsletter, kolom link, lalu wordmark "Alder Health Craft" raksasa mengisi bagian bawah halaman.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)

1. Preloader (semua halaman): "More Good Days Ahead..."
2. Header (bar pil cream, logo sunburst, nav)
3. Hero: strip foto horizontal di atas headline; wordmark raksasa "Alder Health Craft" di samping H1 "Have More Good Days"; subtext; tombol "LEARN MORE" dan "BOOK NOW"
4. "Your doctor refers you. Alder Health Craft supports you." (STEP 01–03; link "LEARN HOW IT WORKS")
5. Marquee asuransi: "Our patients are covered by these insurers" (logo Medicare, Cigna, United Healthcare, UMR, Aetna, Anthem, Sierra Health and Life, Optum, dan lainnya sebagian terlihat); catatan pembatasan plan; link "CHECK YOUR ELIGIBILITY"
6. "What we help with" (tab: "Everyday Habits", "Mental Health", "Referrals and Specialist Care", "And more"; kartu "Virtual", "Collaborative clinicians", "In-network")
7. "Is Alder Health Craft right for you?" ("If you want to:" / "If you need to:"; link "BOOK A CONSULTATION")
8. "Your doctor, connected with Alder Health Craft" (STEP 01–03; kartu gaya chat Emily Hartman dan Dr. Laura Aquino)
9. "Proven Care. Powerful Results." (statistik 95%, 6 months, 4 weeks / 5 sessions; baris biaya "$0-$50")
10. "What people are saying" / "HEAR FROM REAL CUSTOMERS" (kutipan Nicole, Las Vegas; kutipan kedua tanpa nama tercatat; link "READ MORE TESTIMONIALS")
11. CTA penutup: "Set yourself up for more good days." (link "GET STARTED" → 404)
12. Footer (newsletter "SUBSCRIBE", kolom link, "© 2025 Alder Health Craft", wordmark raksasa "Alder Health Craft")

### 6.2 /how-it-works (how-it-works.html)

1. Preloader; header; footer (sama seperti homepage)
2. H1 "How Alder Health Craft works"
3. "How We Pair With You" (langkah 01–03 seperti homepage)
4. "Learn How Alder Health Craft Works" (panel video Vimeo — BUKAN elemen video)
5. "What We Help With" (daftar seperti homepage)
6. "Alder Health Craft pairs with your doctor to support your mental health"
7. "Frequently Asked Questions" (8 pertanyaan, jawaban collapsed)
8. "Still have questions?" — "Contact us"
9. CTA "Set yourself up for more good days."
10. Link: "BOOK AN APPOINTMENT" (https://alderhealthcraft.example), "BOOK A CONSULTATION" (https://alderhealthcraft.example), "GET STARTED" (/book-an-appointment → 404)

### 6.3 /services (services.html)

1. Preloader; header; footer
2. H1 "A connected approach to mental health care"
3. Tiga kartu: "Care Programs", "1:1 Coaching or Therapy", "Medication Management (if appropriate)"
4. Timeline: "What two months with Alder Health Craft could look like" (kartu "MONTH 01"–"MONTH 04" dengan label minggu; teks detail tidak tercatat)
5. "Virtual care from a real human, when and where you need it" (6 poin)
6. FAQ dan CTA yang sama seperti /how-it-works (teks FAQ tidak tercatat penuh)

### 6.4 /providers/provider-highlights (provider-highlights.html)

1. Preloader; header; footer
2. Heading H2 "Meet Our Providers" — TIDAK ada H1 di halaman ini
3. 9 provider bernama + 2 anggota carousel; kutipan + link "MEET DR. HADLEY"
4. Carousel "Meet More of the Team" ("1 of 4"–"4 of 4", tombol "next slide")

### 6.5 /partner-with-us (partner-with-us.html)

1. Preloader; header; footer
2. H1 "Bring Alder Health Craft to your patients."
3. Empat kolom: "Fast for Patients", "Covered by insurance", "Easy for You", "Evidence-Based Care"
4. "Alder Health Craft is currently serving providers at" — satu logo terlihat: "WHASN"
5. "Proven Care. Powerful Results."
6. "HOW IT WORKS" (langkah "Send a referral" / "We reach out to patients" / "Patients get care")
7. "Alder Health Craft works with a range of practices" — "Alder Health Craft PARTNER TYPES": "Primary care", "OB/GYN", "Specialty care", "Behavioral health"
8. Form partner (Name, Email, Company, "What brings you to Alder Health Craft?", tombol "SCHEDULE A CALL" di screenshot / "Submit" di daftar form — lihat §9)
9. Bar lengket bawah: "Interested in partnering with Alder Health Craft?" + "SCHEDULE A CALL"

### 6.6 /patient-testimonials (patient-testimonials.html)

1. Preloader; header; footer
2. H1 "You deserve to feel better. We'll help you get there."
3. "What Alder Health Craft treatment looks like for real patients" — tab "Nicole Grief", "Jennelle Perimenopause", "Andres Depression", "Mandi Postpartum", "Nathan Anxiety"
4. Panel Nicole: "13 million" — "An estimated 13 million people experience grief annually in the United States."; alur "CHALLENGING LIFE EVENT → PAIRED WITH A COACH → DEPRESSION CARE TRACK"
5. Link: "BOOK AN APPOINTMENT" (https://alderhealthcraft.example)

### 6.7 /contact-us (contact-us.html)

1. Preloader; header; footer
2. H1 "Get in Touch"
3. Tiga kolom: "New or existing patient?", "Career opportunities", "Partnership inquiries"
4. Baris krisis: "If you are in crisis, please call 911 or go to your nearest emergency room."
5. TIDAK ada form di halaman ini; hanya 3 tombol mailto (lihat §9)

### 6.8 Halaman 404 (not-found.html)

- Judul: "Not Found"; heading "Page Not Found" — "The page you are looking for doesn't exist or has been moved" — tombol "GO HOME", latar kuning pucat + mark sunburst.

## 7. PER SECTION

### 7.1 Loader / preloader (semua halaman)

- TERLIHAT di load pertama DAN kedua reload.
- Tampilan persis: latar penuh layar kuning pucat dengan satu baris teks serif hitam di tengah: "More Good Days Ahead..." — tanpa logo, tanpa persentase, tanpa spinner.
- Perilaku: di load pertama preloader masih terlihat setelah menunggu 10 detik (0 dari 12 gambar ter-decode saat itu, 8 pending). Preloader hilang belakangan, setelah gambar ter-decode (7 ter-decode, 0 pending). Di reload 1 dan reload 2 preloader lagi-lagi yang pertama ditampilkan dan masih terlihat di tampilan langsung setelah reload.
- Durasi persis: TIDAK TERCATAT — tidak ada pengukuran stopwatch; hanya bahwa durasi melebihi 10 detik di load pertama sebelum hilang. Di replika, tulis ">10 detik di load pertama, durasi persis tidak tercatat" dan JANGAN tulis durasi pasti. Timeout ~10 detik di replika adalah PILIHAN REPLIKA yang diungkap, bukan fakta terukur.

### 7.2 Header (semua halaman)

- Bar pil mengambang warna cream, logo sunburst di kiri, tanpa teks wordmark.
- Nav (urutan persis): "How It Works", "Services", "Our Providers", "Partner With Us", "Patient Testimonials", "Patient Portal".

### 7.3 Hero homepage

- Di atas headline ada strip horizontal foto (keluarga, pasangan, individu) yang bergerak ke kiri sendiri — urutan foto berbeda antar screenshot berurutan.
- Wordmark raksasa "Alder Health Craft" di samping H1 "Have More Good Days".
- Subtext (penuh, dari screenshot): "Build emotional resilience and work through life's challenges with in-network coaching and therapy from Alder Health Craft, available through your doctor's office."
- Tombol di bawah subtext: "LEARN MORE" dan "BOOK NOW" — tujuannya TIDAK TERCATAT (tidak muncul sebagai link di daftar DOM yang terbaca). Di replika keduanya href="#" dengan catatan jujur; tujuan JANGAN ditebak.

### 7.4 "Your doctor refers you. Alder Health Craft supports you."

- Teks: "Alder Health Craft works directly with your doctor to provide virtual, evidence-based mental health coaching and therapy."
- Langkah: "STEP 01 — Sign up through your doctor"; "STEP 02 — Match with a Alder Health Craft provider"; "STEP 03 — Track your progress".
- Link: "LEARN HOW IT WORKS" (/how-it-works).

### 7.5 Marquee asuransi

- Heading: "Our patients are covered by these insurers"
- Logo (bergerak): "Medicare", "Cigna", "United Healthcare", "UMR", "Aetna", "Anthem", "Sierra Health and Life", "Optum" (dan lainnya sebagian terlihat).
- Catatan: "Some plan types may have restrictions. We'll confirm your benefits before you begin."
- Link: "CHECK YOUR ELIGIBILITY" (tujuan tidak tercatat).

### 7.6 "What we help with"

- Tab: "Everyday Habits", "Mental Health", "Referrals and Specialist Care", "And more".
- Item terlihat: "Sleep", "Work stress", "Energy levels", "Mindfulness", "Motivation"; "Grief & loss", "New health diagnoses", "Relationship dynamics", "Pregnancy & post-partum", "Infertility"; "Medication management", "Specialist referrals", "Expert network", "Support groups".
- Kartu: "Virtual" — "Sessions are held by video call or in-person, when and where it suits you."; "Collaborative clinicians" — "Alder Health Craft pairs you with licensed therapists or coaches trained in evidence-based approaches."; "In-network" — "Alder Health Craft works directly with your primary care provider and insurance, so care is coordinated and often covered."
- Pembagian item per tab tidak tercatat secara pasti — di replika item ditampilkan per kelompok seperti tercatat di laporan, dengan catatan jujur.

### 7.7 "Is Alder Health Craft right for you?"

- "If you want to:" / "If you need to:" — bullet: "Build emotional resilience", "Cope with chronic illness", "Work through grief and loss", "Build healthy habits", "Feel more present with loved ones", "Improve sleep or reduce anxiety" / "Navigate a tough life transition", "Feel less overwhelmed", "Process trauma", "Cope with perimenopause or postpartum", "Manage your ADHD" / "Find a care team that listens to you".
- Link: "BOOK A CONSULTATION" (https://alderhealthcraft.example).

### 7.8 "Your doctor, connected with Alder Health Craft"

- Teks: "Alder Health Craft partners with your doctor to offer virtual, in-network coaching and therapy."
- Tiga langkah: "STEP 01 — Visit your Doctor for Physical Health"; "STEP 02 — Work with Alder Health Craft for regular mental health support"; "STEP 03 — Team-wide communication to keep everyone informed".
- Kartu gaya chat dari "Emily Hartman, Licensed Therapist" dan "Dr. Laura Aquino, Primary Care Doctor" (isi chat tidak tercatat penuh).

### 7.9 "Proven Care. Powerful Results."

- Teks: "Alder Health Craft protocols and care programs are designed by leading physicians with decades of experience in psychiatry, psychology, primary care, and women's health."
- Statistik: "95% of patients" (kalimat penuh tidak tercatat); "6 months to see meaningful progress" (parafrasa dari kartu "6 months" yang terlihat); "4 weeks" / "5 sessions" (kata-kata persis kalimat sekitarnya tidak tercatat — kartu hanya sebagian terbaca).
- Baris biaya: "Most patients pay between $0-$50 per session depending on their plan's copay."

### 7.10 "What people are saying" / "HEAR FROM REAL CUSTOMERS"

- Kutipan: "I signed up for Alder Health Craft, extremely skeptical that anything would help me get through this time. But through their guidance, I was able to manage my stress and feelings of anxiety. I don't think I could have done it without them." — "NICOLE, LAS VEGAS"
- Kutipan kedua: "In just three months, I went from feeling depressed and hopeless to becoming myself again. Alder Health Craft helped me get my life back." (nama penulis kedua tidak tercatat).
- Link: "READ MORE TESTIMONIALS" (/patient-testimonials).

### 7.11 CTA penutup

- "Set yourself up for more good days." — "Because when you feel your best, you can thrive no matter what life throws your way."
- Link: "GET STARTED" (/book-an-appointment — path itu 404, lihat §2).

### 7.12 Footer (semua halaman)

- Blok newsletter "SUBSCRIBE" — "Join our newsletter to stay up to date on features and releases." — field "Enter your email", tombol "Subscribe".
- "© 2025 Alder Health Craft" (BUKAN 2026).
- Link "Privacy Policy" dan "Terms of Service" — keduanya href="#" (placeholder MATI — JANGAN dibuat halaman).
- Kolom "WHAT WE OFFER": "How it Works", "Services", "Patient Testimonials".
- Kolom "GET IN TOUCH": "Contact Us", "Patient Portal".
- Kolom "CONNECT WITH US": "Instagram" (https://alderhealthcraft.example), "LinkedIn" (https://alderhealthcraft.example).
- Wordmark "Alder Health Craft" raksasa di bawah halaman.

### 7.13 /how-it-works — detail

- Judul: "Alder Health Craft | How it works"; H1 "How Alder Health Craft works" — "Alder Health Craft partners with your doctor to offer virtual, in-network coaching and therapy, so you can bui..." (terpotong).
- Section: "How We Pair With You" (langkah 01–03 seperti homepage), "Learn How Alder Health Craft Works" (video Vimeo, lihat §8), "What We Help With" (daftar seperti homepage), "Alder Health Craft pairs with your doctor to support your mental health", "Frequently Asked Questions" (8 pertanyaan, jawaban collapsed), "Still have questions?" — "Contact us", CTA "Set yourself up for more good days."
- Link: "BOOK AN APPOINTMENT" (https://alderhealthcraft.example), "BOOK A CONSULTATION" (https://alderhealthcraft.example), "GET STARTED" (/book-an-appointment).

### 7.14 /services — detail

- Judul: "Alder Health Craft | Services"; H1 "A connected approach to mental health care".
- Tiga kartu: "Care Programs" — "Alder Health Craft's Care Programs offer structured, evidence-based support to help you identify your emotional triggers and develop durable coping skills..."; "1:1 Coaching or Therapy"; "Medication Management (if appropriate)".
- Timeline: "What two months with Alder Health Craft could look like" (kartu bulan "MONTH 01"–"MONTH 04" dengan label minggu; teks detail tidak tercatat).
- Section: "Virtual care from a real human, when and where you need it" — "Connect 1:1 with a Master's-level clinician", "Share your preferences", "Receive structured guidance through a Care Program", "Get medication consultation and monitoring, if you need it", "Chat with us outside of sessions", "Measure your progress".
- FAQ dan CTA yang sama seperti /how-it-works. Tidak ada harga (pencarian $ tidak menghasilkan apa-apa di halaman ini).

### 7.15 /providers/provider-highlights — detail

- Judul "Provider highlights" (tanpa prefix "Alder Health Craft"), heading H2 "Meet Our Providers" — TIDAK ada H1; teks: "Get to know a few of Alder Health Craft's providers—each with their own specialties and approach, all here to support you."
- Provider terlihat: "Julia Williams, LPC" — "MARRIAGE & FAMILY"; "Estefania Gil Fasola, MFT-I" — "BILINGUAL (SPANISH)"; "Jessica Melford, LMSW" — "TRAUMA INFORMED CARE"; "Amy Towry, LMSW" — "WOMEN'S HEALTH"; "Tessa Grooms, LMSW" — "ADDICTION", "CANCER SUPPORT", "WOMEN'S HEALTH", "LGBTQ+", "MARRIAGE & FAMILY"; "Tejal Patel, MSW" — "LIFE TRANSITIONS"; "Nichole Maxwell, LCPC" — "WOMEN'S HEALTH"; "Dana Middleton, LMFT" — "TRAUMA INFORMED CARE"; "Chenitta Hall, LMSW" — "CANCER SUPPORT"; plus anggota carousel "Kimberly Gabriela Céspedes Torres, MSW, LGSW" dan "Fredrica Hendrix, PH.D, CLINICAL PSYCHOLOGIST".
- Kutipan: "Alder Health Craft works hard to provide accessible, affordable and excellent mental health care..." dan "Collaborative care allows us to treat the whole person—not just their symptoms..." — "HEAR FROM OUR PSYCHIATRIST", link "MEET DR. HADLEY" (halaman detail tidak dibuka — di replika mengarah ke not-observed.html).

### 7.16 /partner-with-us — detail

- Judul "Alder Health Craft | Partner With Us"; H1 "Bring Alder Health Craft to your patients." — "Alder Health Craft makes it easy for you to support your patients' mental health with our virtual, evi..." (terpotong).
- Empat kolom: "Fast for Patients" — "Referring is easy—simply fax to our central number, and we'll begin patient outreach. Appointments are available within 24 hours."; "Covered by insurance" — "No surprises - Alder Health Craft services are covered under your existing payer contracts through Collaborative Care codes. All billing is done through your practice—no need to set up anything new."; "Easy for You" — "Receive real time updates on patient progress and outcomes through our Collaborative Care model."; "Evidence-Based Care" — "Measurement-based care overseen by double board-certified psychiatrists under the Collaborative Care model."
- "Alder Health Craft is currently serving providers at" — satu logo terlihat: "WHASN" (Women's Health Associates of Southern Nevada); logo provider lain tidak tercatat.
- Section: "Proven Care. Powerful Results.", "HOW IT WORKS" (langkah "Send a referral" / "We reach out to patients" / "Patients get care"), "Alder Health Craft works with a range of practices" — "Alder Health Craft PARTNER TYPES": "Primary care", "OB/GYN", "Specialty care", "Behavioral health".
- Bar lengket bawah: "Interested in partnering with Alder Health Craft?" + "SCHEDULE A CALL".

### 7.17 /patient-testimonials — detail

- Judul "Alder Health Craft | Patient Testimonials"; H1 "You deserve to feel better. We'll help you get there." — "Alder Health Craft's virtual, evidence-based mental health coaching and therapy flexes to meet your needs, so you can get the the right level of support at each step in your journey." (sic — "the" ganda seperti ditampilkan; JANGAN diperbaiki).
- Heading: "What Alder Health Craft treatment looks like for real patients" dengan tab "Nicole Grief", "Jennelle Perimenopause", "Andres Depression", "Mandi Postpartum", "Nathan Anxiety".
- Panel Nicole: "13 million" — "An estimated 13 million people experience grief annually in the United States."; alur "CHALLENGING LIFE EVENT → PAIRED WITH A COACH → DEPRESSION CARE TRACK".
- Teks cerita pasien penuh tidak tercatat (terpotong di tampilan yang terbaca).
- Link: "BOOK AN APPOINTMENT" (https://alderhealthcraft.example).

### 7.18 /contact-us — detail

- Judul "Alder Health Craft | Contact"; H1 "Get in Touch" — subtext yang sama seperti H1 testimonials (lihat §7.17 — subtext itu adalah kalimat dengan "the the" ganda; di halaman ini subtext persisnya tidak dikutip terpisah, jadi di replika subtext ditulis sama seperti di testimonials dengan catatan jujur).
- Tiga kolom: "New or existing patient?" — "Our team would love to hear from you. Just tell us how we can help."; "Career opportunities" — "Join the team that is reimagining mental and behavioral health care for people of all ages."; "Partnership inquiries" — "Reach out for marketing opportunities or partnerships."
- Baris krisis: "If you are in crisis, please call 911 or go to your nearest emergency room."
- Tidak ada nomor telepon atau alamat pos yang terlihat.

## 8. KOMPONEN & INTERAKSI

- Preloader: teks statis, tanpa spinner, tanpa persentase, tanpa logo; tampil di load pertama dan reload; hilang setelah gambar ter-decode (>10 detik di load pertama).
- Strip foto hero: bergerak horizontal ke kiri sendiri; urutan foto berbeda antar screenshot.
- Marquee asuransi: logo bergeser (scroll); kecepatan tidak tercatat.
- Tab "What we help with": 4 tab; perilaku ganti panel tidak diuji secara detail.
- Tab Testimonials: 5 tab pasien; tab, tidak bergerak otomatis.
- Carousel "Meet More of the Team" di Providers: region carousel, grup "1 of 4" sampai "4 of 4", tombol "next slide"; autoplay tidak tercatat.
- FAQ /how-it-works: 8 pertanyaan, jawaban collapsed (tidak dibuka).
- Video Vimeo /how-it-works: panel berlabel + tombol Play di replika — BUKAN elemen video. Video tidak diputar saat load (progress 0); autoplay tidak tercatat; durasi tidak tercatat.
- Form newsletter footer dan form partner: hanya diamati, tidak pernah diisi.
- /contact-us: TIDAK ada form; hanya 3 tombol mailto.
- Scroll-reveal / hover effect: tidak diukur; durasi tidak tercatat.
- Cookie banner / pop-up / modal: TIDAK ada di halaman mana pun.

### §8A — Gerakan individual

Ringkasan §8A: Total: 24 gerakan. Terverifikasi (V): 6 gerakan. Belum teramati (B): 10 gerakan/elemen. Tidak ada di situs (X): 8 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Preloader "More Good Days Ahead..." tampil | Load pertama dan reload | Latar penuh layar kuning pucat, satu baris teks serif hitam di tengah; tanpa logo, tanpa persentase, tanpa spinner | tidak tercatat | V |
| V2 | Preloader hilang setelah gambar ter-decode | Gambar selesai ter-decode | Di load pertama preloader masih terlihat setelah menunggu 10 detik (0 dari 12 gambar ter-decode, 8 pending); hilang belakangan setelah gambar ter-decode (7 ter-decode, 0 pending) | tidak tercatat | V |
| V3 | Strip foto hero bergerak ke kiri sendiri | Load halaman / waktu berlalu | Strip horizontal foto (keluarga, pasangan, individu) bergerak ke kiri sendiri; urutan foto berbeda antar screenshot berurutan | tidak tercatat | V |
| V4 | Marquee logo asuransi scroll | Load halaman / waktu berlalu | Baris logo asuransi ("Medicare", "Cigna", "United Healthcare", "UMR", "Aetna", "Anthem", "Sierra Health and Life", "Optum") tampak sebagai marquee yang scroll | tidak tercatat | V |
| V5 | Carousel "Meet More of the Team" di Providers | Klik tombol "next slide" | Grup carousel berganti, "1 of 4" sampai "4 of 4" | tidak tercatat | V |
| V6 | Tab Testimonials mengganti panel | Klik tab ("Nicole Grief", "Jennelle Perimenopause", "Andres Depression", "Mandi Postpartum", "Nathan Anxiety") | Panel pasien berganti; tab, tidak bergerak otomatis sesuai pengamatan | tidak tercatat | V |
| B1 | Tab "What we help with" mengganti panel | Klik tab ("Everyday Habits", "Mental Health", "Referrals and Specialist Care", "And more") | Panel bantuan berganti; perilaku ganti panel tidak diuji secara detail | tidak tercatat | B |
| B2 | FAQ /how-it-works (8 pertanyaan) mengembang | Klik pertanyaan | Jawaban tampil; jawaban collapsed dan tidak dibuka saat observasi | tidak tercatat | B |
| B3 | Tombol Play video Vimeo di /how-it-works | Klik "Play" | Video "Learn How Alder Health Craft Works" diputar; video tidak diputar saat observasi (progress 0) | tidak tercatat | B |
| B4 | Submit form newsletter footer | Submit form | Form terkirim; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B5 | Submit form /partner-with-us | Submit form | Form terkirim; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B6 | Klik tombol hero "LEARN MORE" / "BOOK NOW" | Klik tombol | Tujuan tombol terbuka; tujuan tidak tercatat (tidak muncul sebagai link di daftar DOM yang terbaca) | tidak tercatat | B |
| B7 | Klik link "CHECK YOUR ELIGIBILITY" / "BOOK A CONSULTATION" / "BOOK AN APPOINTMENT" | Klik link | Tujuan eksternal terbuka; alur di balik link eksternal tidak dibuka saat observasi | tidak tercatat | B |
| B8 | Autoplay carousel "Meet More of the Team" | Waktu berlalu | Carousel berganti sendiri; autoplay tidak tercatat | tidak tercatat | B |
| B9 | Scroll-reveal section / hover state (nav, tombol, kartu) | Scroll / hover | Section muncul saat scroll; efek hover; tidak diukur | 300–500ms (transition .3s cubic-bezier(.215,.61,.355,1) dominan; .5s cubic-bezier(.86,0,.07,1) untuk background/box-shadow/opacity di CSS) | B |
| B10 | Sign-in Patient Portal ("Log In" / "Sign in with passkey") | Klik / submit sign-in | Masuk ke akun; tidak sign-in saat observasi | tidak tercatat | B |
| X1 | Cookie banner / consent | — | Tidak ada cookie banner yang terlihat di halaman mana pun yang dikunjungi; pencarian "cookie" di homepage kosong | tidak tercatat | X |
| X2 | Pop-up / modal | — | Tidak ada pop-up atau modal yang terlihat di halaman mana pun yang dikunjungi | tidak tercatat | X |
| X3 | Elemen video di homepage / halaman lain | — | Tidak ada video yang terlihat di homepage atau halaman lain; satu-satunya video ada di /how-it-works (iframe Vimeo) | tidak tercatat | X |
| X4 | Autoplay video | — | Video tidak diputar saat load (progress 0); autoplay tidak tercatat, tidak ada autoplay yang teramati | tidak tercatat | X |
| X5 | Halaman Pricing mandiri | — | Tidak ada halaman pricing, plan, tier, atau daftar harga yang terlihat di mana pun | tidak tercatat | X |
| X6 | Halaman About / Blog | — | Tidak ada halaman/link "About" atau "Blog" di nav atau footer | tidak tercatat | X |
| X7 | Spinner / persentase / logo di preloader | — | Preloader hanya satu baris teks; tanpa logo, tanpa persentase, tanpa spinner | tidak tercatat | X |
| X8 | Form di /contact-us | — | Tidak ada form di /contact-us; hanya 3 tombol mailto | tidak tercatat | X |

Catatan: V = terverifikasi, B = belum teramati, X = tidak ada di situs. Semua durasi "tidak tercatat" kecuali B9 (300–500ms, dari transition .3s/.5s di CSS situs — lihat section INSPEKSI TERMINAL di prompt-final).

## 9. ALUR (form)

- Newsletter footer (semua halaman utama): form "Stay up to date form" — textbox "Enter your email" [wajib], tombol "Subscribe". Tidak diisi; alur setelah submit tidak tercatat.
- /partner-with-us: form "Stay up to date form" — textbox "Name" [wajib], textbox "Email" [wajib], textbox "Company" [wajib], textbox "What brings you to Alder Health Craft?" [wajib], tombol "Submit" (teks tombol adalah "Submit" di daftar form; tombol kuning yang terlihat di screenshot berbunyi "SCHEDULE A CALL" — label persis tidak tercatat dengan pasti; di replika tombol terlihat berbunyi "SCHEDULE A CALL" dengan catatan jujur ini di laporan beda). Tidak diisi.
- /contact-us: TIDAK ada form; tiga tombol link mailto: "CONTACT SUPPORT" (mailto:hello@alderhealthcraft.example), "CONTACT CAREERS" (mailto:hello@alderhealthcraft.example), "CONTACT PARTNERSHIPS" (mailto:hello@alderhealthcraft.example).
- Patient Portal (alderhealthcraft.example → /account/login?target_url=%2F): form sign-in — H1 "Sign-in", textbox "Email" (placeholder "name@example.com"), tombol "Log In" dan "Sign in with passkey", catatan "Protected by reCAPTCHA — Privacy Policy · Terms of Service". Tidak sign-in.

## 10. RESPONSIF

- Hanya desktop yang diamati (viewport 1919×998).
- Layout mobile/tablet: TIDAK TERCATAT — jangan ditebak. Replika memakai layout responsif dasar (satu kolom di layar sempit) sebagai pilihan replika yang diungkap, bukan klaim observasi.

## 11. YANG TIDAK ADA

- Cookie banner / pop-up / modal — tidak ada yang terlihat di halaman mana pun.
- Halaman Pricing / plan / tier / daftar harga — tidak ada.
- Halaman About / Blog — tidak ada di nav atau footer.
- Video di homepage atau halaman lain — hanya satu video (iframe Vimeo) di /how-it-works.
- Spinner, persentase, atau logo di preloader — hanya teks "More Good Days Ahead...".
- Form di /contact-us — hanya 3 tombol mailto.
- Nomor telepon atau alamat pos — tidak ada yang terlihat di /contact-us.
- Halaman Privacy Policy / Terms of Service yang terpisah — link footer keduanya href="#" (placeholder mati).
- Baris copyright 2026 — footer menulis "© 2025 Alder Health Craft".

## 12. YANG BELUM PASTI

1. Durasi persis preloader — hanya diketahui >10 detik di load pertama; durasi persis tidak tercatat. Timeout ~10 detik di replika adalah pilihan replika.
2. Kecepatan/durasi strip foto hero, marquee asuransi, carousel Providers, dan scroll-reveal — tidak tercatat.
3. Tujuan persis tombol hero "LEARN MORE" / "BOOK NOW" — tidak tercatat.
4. Teks penuh paragraf panjang dan semua jawaban FAQ yang collapsed — tidak tercatat (terpotong di tampilan yang terbaca).
5. Kata-kata penuh kartu statistik "95% of patients", "6 months", dan "4 weeks / 5 sessions" — tidak tercatat.
6. Logo provider di /partner-with-us di luar "WHASN" — tidak tercatat.
7. Halaman detail provider individual — tidak dibuka.
8. Halaman eksternal Instagram/LinkedIn — tidak dibuka.
9. Isi Privacy Policy dan Terms of Service — tidak tercatat (link placeholder "#").
10. Apa pun di balik sign-in (akun Patient Portal, alur booking di alderhealthcraft.example dan alderhealthcraft.example) — tidak tercatat; tidak sign-in, tidak diisi, tidak disubmit.
11. Layout mobile — tidak tercatat (hanya desktop).
12. Pembagian item "What we help with" per tab — tidak tercatat secara pasti.
13. Isi chat kartu Emily Hartman dan Dr. Laura Aquino — tidak tercatat penuh.
14. Teks cerita pasien penuh di /patient-testimonials (selain panel Nicole) — tidak tercatat.
15. Teks detail kartu "MONTH 01"–"MONTH 04" di /services — tidak tercatat.
16. Label persis tombol form /partner-with-us — "Submit" di daftar form vs "SCHEDULE A CALL" di screenshot; tidak tercatat dengan pasti.
17. Tujuan link "CHECK YOUR ELIGIBILITY" — tidak tercatat.
18. Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
