# SPESIFIKASI REPLIKA — Alder Health Nine

- URL: https://alderhealthnine.example
- Jenis situs: Sistem kesehatan / rumah sakit & pusat bedah (spine & orthopedics)
- Tanggal observasi: Kamis 26 Nov 2026, ~07:16–07:21 +03 (Asia/Riyadh), browser desktop 1919×998, Environment 1, observasi live oleh Agot
- Sumber kebenaran satu-satunya: `~/workspace/replika-website-270/inspeksi-visual-batch8-2026-11-26.md`, bagian "4. Alder Health Nine"
- Nomor: #39, batch 8, proyek 2145 template
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet. Semua durasi animasi "tidak tercatat" kecuali dinyatakan lain. Yang tidak terverifikasi ditulis jujur sebagai tidak terverifikasi / tidak tercatat — tidak dikarang.

## 1. IDENTITAS

- Nama situs: Alder Health Nine
- URL: https://alderhealthnine.example
- Jenis situs: Sistem kesehatan — rumah sakit bedah dan pusat bedah rawat jalan, fokus spine (tulang belakang) dan orthopedics (ortopedi)
- Tanggal observasi: 26 Nov 2026
- Tidak ada pembelian, sign-in, atau pengisian form saat observasi. Tidak ada tombol consent/cookie yang diklik.

## 2. PETA SITUS

Halaman utama yang ditiru: homepage + Locations + About + News + Coming Soon + halaman Not Found (untuk /contact).

- Homepage — https://alderhealthnine.example
- Locations — https://alderhealthnine.example — "Hospital Locations | Alder Health Nine"
- About — https://alderhealthnine.example — "About Us | Alder Health Nine"
- News — https://alderhealthnine.example — "Newsroom | Alder Health Nine"
- Coming Soon — https://alderhealthnine.example — "Providers Coming Soon | Alder Health Nine" (tujuan tombol "Get Started" dan semua tombol "See Our Providers")
- Not Found — https://alderhealthnine.example → halaman "Not Found" (H1 "Oh no.") — TIDAK ada halaman Contact mandiri
- Halaman yang disebut di menu/footer tetapi TIDAK dibuka saat observasi: "What to Expect", "Leadership", "Physician Partners", "Careers", artikel berita individual, episode podcast individual, halaman provider, "Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine". Tidak ditiru isinya; hanya namanya dicatat di §12.

## 3. PALET WARNA

Perkiraan visual dari screenshot:

- Biru gelap (hero, section Mission, CTA akhir): perkiraan #0B2A4A / biru gelap — latar hero, mission, dan CTA penutup.
- Biru pucat (section SPINE, teaser Locations, ORTHOPEDICS, Testimoni, footer): perkiraan #E8F0F7 / biru sangat pucat — latar section isi dan footer.
- Kuning (tombol pill, underline coretan tangan): perkiraan #F5C518 / kuning — tombol "Get Started", "About Alder Health Nine", "See Our Providers", "See Our Locations", dan underline coretan tangan.
- Putih: header, teks di atas latar biru gelap.
- Hitam / teks gelap: teks isi di atas latar biru pucat.
- Tidak ada warna lain yang terverifikasi.

## 4. TIPOGRAFI

- Font display: sans-serif tebal untuk headline ("Your health, our priority", "SPINE", "ORTHOPEDICS"). Berat: bold (teramati).
- Font isi: sans-serif regular untuk teks paragraf dan bullet.
- Heading section memakai huruf kapital sesuai teks verbatim di §7 — disalin apa adanya, tidak diubah.
- Kata yang digarisbawahi coretan tangan kuning: "our priority" (hero), "YOU" (mission), "creating" (halaman Locations), "soon!" (halaman Coming Soon).
- Tidak ada klaim nama font atau ukuran pasti — tidak terverifikasi dari stylesheet.

## 5. LAYOUT UMUM

- Full-width dengan container isi; header satu baris (wordmark kiri, menu tengah, tombol pill kanan).
- Header TIDAK sticky — hilang saat scroll ke bawah, muncul lagi di atas.
- Section berurutan dari atas ke bawah sesuai §6; latar berselang biru gelap / biru pucat.
- Radius sudut: tombol berbentuk pill (membulat penuh, teramati).
- Gambar hero dan foto section adalah gambar diam; dalam replika ini diganti placeholder CSS/gradasi berlabel (tanpa gambar apa pun — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate; semua visual memakai placeholder berlabel, bukan gambar).
- Footer satu baris — tanpa kolom, tanpa alamat, tanpa telepon, tanpa newsletter.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (atas ke bawah)

1. Header (putih, tidak sticky): wordmark "Alder Health Nine" + mark seperti salib melingkar; menu "About Alder Health Nine ⌄", "Locations ⌄", "News ⌄"; tombol pill kuning "Get Started"
2. Hero (biru gelap, full width): foto wanita lanjut usia bertongkat didukung wanita muda berseragam scrub biru muda dengan stetoskop dan ID badge; H1 "Your health, our priority"; tombol pill kuning "About Alder Health Nine"
3. Section SPINE (biru pucat): H1 "SPINE"; H2 "Struggling with neck or back pain? We're here to help you reclaim a pain-free life."; 3 bullet; tombol "See Our Providers"; foto dokter memegang model tulang belakang
4. Section teaser Locations (biru pucat): H2 "Take the first step to better health. Find a Alder Health Nine facility near you."; tombol "See Our Locations"
5. Section ORTHOPEDICS (biru pucat): H1 "ORTHOPEDICS"; H2 "Painful joints slowing you down? Let's help you get back to doing what you love."; 3 bullet; tombol "See Our Providers"; foto dokter memeriksa lutut pasien
6. Section Mission (biru gelap): H2 "We believe YOU deserve to be put first when it comes to health care."; teks misi
7. Section Testimoni (biru pucat): H2 "Curious what makes Alder Health Nine so special? Our patients say it best!"; carousel 7 kartu pasien, 3 terlihat sekaligus, tombol "Previous slide" dan "Next slide"
8. CTA akhir (biru gelap): H2 "Ready to live life to the fullest again? Find a Alder Health Nine provider today!"; tombol "See Our Providers"; link "↑" back-to-top
9. Footer (biru pucat, satu baris): logo "Alder Health Nine"; "©2026 Alder Health Nine | All Rights Reserved"; ikon sosial Facebook, Instagram, LinkedIn, Twitter; link dipisah "|": "Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine"

### 6.2 Locations — /locations

1. Header (sama)
2. H1 "We're creating a new kind of healthcare experience."; teks reimagining healthcare; tombol "See Our Providers"
3. "14 Locations"
4. Sub-heading "We believe YOU deserve to be put first when it comes to healthcare. Find a Alder Health Nine facility near you."
5. Tab filter "All Locations", "Texas", "Florida"
6. Daftar 14 fasilitas (kota, nama, alamat, telepon — lihat §7.2; alamat/telepon hanya tercatat verbatim untuk 3 fasilitas, plus satu contoh Houston yang hubungannya dengan nama dropdown tidak terverifikasi)
7. "200k Patients since 2017."
8. Testimoni "Mick, Happy patient"
9. Footer (sama)

### 6.3 About — /about

1. Header (sama)
2. H1 "Healthcare that puts YOU first."; 2 paragraf pembuka; tombol "Learn More"
3. "Compassionate care, tailored to YOU." + teks
4. MISSION / VISION / VALUES ("Service", "Respect", "Leadership")
5. CTA "Ready to transform healthcare? Join the Alder Health Nine team and be a part of the change!"; tombol "Join Our Team"
6. Footer (sama)

### 6.4 News — /news

1. Header (sama)
2. H1 "News"; tab filter "Everything", "In the News", "Press Releases", "Podcasts", "Blog"
3. Item unggulan (Press Releases, 29 Okt 2026, Mia Stillman CPO) + tombol "Read Article"
4. Daftar item lain (lihat §7.4)
5. Tombol "Show more posts"; "Have a media request? Send Your Request" (mailto:hello@alderhealthnine.example)
6. Footer (sama)

### 6.5 Coming Soon — /coming-soon

1. Header (sama)
2. H1 "Coming soon!"; teks "Our provider information is coming soon. Stay tuned for updates!"; tombol "Back to homepage"
3. Footer (sama)

### 6.6 Not Found — /contact (404)

1. Header (sama)
2. H1 "Oh no."; teks "Looks like this page doesn't exist, sorry. That button below seems pretty important right about now."; tombol "Back to homepage"
3. Footer (sama)

## 7. PER SECTION

### 7.1 Header dan menu dropdown

- Wordmark "Alder Health Nine" dengan mark seperti salib melingkar di kiri.
- Menu tengah: "About Alder Health Nine ⌄", "Locations ⌄", "News ⌄" — dropdown terbuka saat hover.
- Tombol pill kuning kanan: "Get Started" → https://alderhealthnine.example
- Tidak ada kotak search, nomor telepon, sign-in, atau cart di header.

**Dropdown About Alder Health Nine (hover):**

- "About Alder Health Nine — Our unwavering commitment to compassionate care and our core values."
- "What to Expect — Learn about the Alder Health Nine Experience."
- "Leadership — Meet the Alder Health Nine team, here to serve YOU."
- "Physician Partners — Our spinal and orthopedic experts will partner with you on the path to recovery."
- "Careers — Help us redefine healthcare and deliver compassionate, personalized care across the nation."

**Dropdown Locations (hover):**

- "All Locations" plus 14 fasilitas: "Alder Health Nine North Houston Surgical Hospital", "Alder Health Nine Surgical Hospital Plano", "Alder Health Nine Orthopedic Hospital Carrollton", "Coppell Surgery Center", "Delray Beach Surgical Suites", "Alder Health Nine Houston Medical Center", "Alder Health Nine Hill Country ASC", "Alder Health Nine Orthopedic and Spine Hospital", "Alder Health Nine Outpatient Surgery Euless", "Alder Health Nine Outpatient Surgery Westover Hills", "Alder Health Nine Outpatient Surgery Frisco", "Alder Health Nine Outpatient Surgery Austin", "Alder Health Nine Outpatient Surgery Corpus Christi", "Alder Health Nine Oak Creek Surgery Center".

**Dropdown News (hover):**

- "All News", "Alder Health Nine in the News", "Press Releases", "Podcast — Beyond Bones and Muscles", "Blog".

### 7.2 Homepage — detail section

**Hero:** foto wanita lanjut usia bertongkat didukung wanita muda berseragam scrub biru muda dengan stetoskop dan ID badge. Headline (H1): "Your health, our priority" — "our priority" tebal dengan underline kuning coretan tangan. Tidak ada paragraf subtext di hero. Satu tombol pill kuning: "About Alder Health Nine".

**SPINE:** H1 "SPINE"; H2 "Struggling with neck or back pain? We're here to help you reclaim a pain-free life." Bullet:

- "Treatment and surgery for your neck or spine"
- "Ongoing management for chronic pain"
- "State-of-the-art, minimally-invasive treatments designed to empower you on your journey to recovery"

Tombol: "See Our Providers". Foto: dokter memegang model tulang belakang.

**Teaser Locations:** H2 "Take the first step to better health. Find a Alder Health Nine facility near you." Tombol: "See Our Locations". Tidak ada daftar fasilitas di homepage.

**ORTHOPEDICS:** H1 "ORTHOPEDICS"; H2 "Painful joints slowing you down? Let's help you get back to doing what you love." Bullet:

- "Pain management and treatments for sports and work-related injuries"
- "Personalized treatment plans for age-related conditions"
- "Joint replacement surgeries"

Tombol: "See Our Providers". Foto: dokter memeriksa lutut pasien.

**Mission:** H2 "We believe YOU deserve to be put first when it comes to health care." ("YOU" dengan underline kuning coretan tangan.) Teks: "At Alder Health Nine, we combine advanced treatments with genuine warmth, ensuring your comfort extends beyond the operating room. Every detail is designed to make you feel at ease, from our welcoming facilities to our dedicated team."

**Testimoni:** H2 "Curious what makes Alder Health Nine so special? Our patients say it best!" Carousel 7 kartu pasien, 3 terlihat sekaligus, tombol "Previous slide" dan "Next slide". Kartu (disalin dari laporan; beberapa kutipan terpotong dengan "…" seperti di laporan):

- 1/7 — "Just had my first ever surgery yesterday and let me tell you!! They are amazing! … They deserve a 5 star rating. I would 100% recommend this facility to anyone needing surgery." — Alder Health Nine Outpatient Surgery Westover Hills
- 2/7 — "The facility was nice and clean. Staff was wonderful. They made me feel very comfortable before and after my procedure." — Delray Beach Surgical Suites
- 3/7 — "This is a great place to have your surgery if you need it. If you need back surgery I highly recommend Dr. DeLoach!" — Alder Health Nine Orthopedic + Spine Hospital San Antonio
- 4/7 — "This staff is heaven sent!! My very first surgery and I can't thank them enough.." — Alder Health Nine North Houston Surgical Hospital
- 5/7 — "This was my 3rd time there and everyone is 100% committed to ensuring you have a nice, safe experience. I really appreciate their commitment to personalized care." — Alder Health Nine Outpatient Surgery Euless
- 6/7 — "I had neck surgery last month. All the staff was very friendly and helpful. I was pleasantly surprised how smooth everything went." — Alder Health Nine Orthopedic + Spine Hospital San Antonio
- 7/7 — "I had surgery recently at Alder Health Nine Outpatient. It was a positive experience from admission to discharge." — Alder Health Nine Outpatient Surgery Corpus Christi

**CTA akhir:** H2 "Ready to live life to the fullest again? Find a Alder Health Nine provider today!" Tombol: "See Our Providers". Link "↑" back-to-top terlihat.

**Footer:** logo "Alder Health Nine" kiri; "©2026 Alder Health Nine | All Rights Reserved"; ikon sosial Facebook, Instagram, LinkedIn (tercantum dua kali di data halaman), Twitter; link dipisah "|": "Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine". Satu baris — tanpa kolom, tanpa alamat, telepon, atau newsletter.

### 7.3 Locations — detail

- Judul: "Hospital Locations | Alder Health Nine".
- H1: "We're creating a new kind of healthcare experience." ("creating" dengan underline kuning coretan tangan.)
- Teks: "Alder Health Nine is reimagining healthcare to provide the best experience to our patients. Our growing network of facilities across the country prioritizes personalized care, a warm and welcoming environment, and a focus on making your stay as comfortable as possible."
- Tombol: "See Our Providers".
- "14 Locations".
- Sub-heading: "We believe YOU deserve to be put first when it comes to healthcare. Find a Alder Health Nine facility near you."
- Tab filter: "All Locations", "Texas", "Florida".
- "200k Patients since 2017."
- Testimoni "Mick, Happy patient": "I'm not fond of the reason I had to seek the treatment I received, but I am ecstatic over the fact that it was at Alder Health Nine where I found relief and outstanding care."

**14 fasilitas** — daftar nama mengikuti dropdown Locations (14 nama). Alamat dan telepon hanya tercatat verbatim untuk 3 fasilitas di bawah; 11 fasilitas lainnya tercatat namanya (dari dropdown Locations + daftar halaman Locations) dan negaranya mengikuti pernyataan laporan bahwa Delray Beach adalah satu-satunya lokasi Florida dan 13 lainnya di Texas. Alamat/telepon 11 fasilitas itu TIDAK tercatat di laporan — tidak dikarang.

1. Alder Health Nine North Houston Surgical Hospital — Texas; alamat/telepon tidak tercatat
2. Alder Health Nine Surgical Hospital Plano — Plano, TX — "4100 Mapleshade Ln, (972) 265-1050"
3. Alder Health Nine Orthopedic Hospital Carrollton — Texas; alamat/telepon tidak tercatat
4. Coppell Surgery Center — Texas; alamat/telepon tidak tercatat
5. Delray Beach Surgical Suites — Delray Beach, FL — "555 SE 5th Ave, (561) 332-3766" (satu-satunya lokasi Florida)
6. Alder Health Nine Houston Medical Center — Texas; alamat/telepon tidak tercatat
7. Alder Health Nine Hill Country ASC — Texas; alamat/telepon tidak tercatat
8. Alder Health Nine Orthopedic and Spine Hospital — Bellaire, TX — "4801 Bissonnet St., (346) 826-8206"
9. Alder Health Nine Outpatient Surgery Euless — Texas; alamat/telepon tidak tercatat
10. Alder Health Nine Outpatient Surgery Westover Hills — Texas; alamat/telepon tidak tercatat
11. Alder Health Nine Outpatient Surgery Frisco — Texas; alamat/telepon tidak tercatat
12. Alder Health Nine Outpatient Surgery Austin — Texas; alamat/telepon tidak tercatat
13. Alder Health Nine Outpatient Surgery Corpus Christi — Texas; alamat/telepon tidak tercatat
14. Alder Health Nine Oak Creek Surgery Center — Texas; alamat/telepon tidak tercatat

Catatan jujur: halaman Locations juga menampilkan contoh "Houston, TX — Houston Premier Surgery Center at LNHSH, 8731 Katy Freeway, Suite 350, (281) 930-6500". Apakah nama itu fasilitas yang sama dengan "Alder Health Nine North Houston Surgical Hospital" (No. 1) atau fasilitas ke-15 tidak terverifikasi di laporan — dicatat apa adanya, tidak digabung paksa dan tidak dihitung ganda.

### 7.4 About — detail

- Judul: "About Us | Alder Health Nine".
- H1: "Healthcare that puts YOU first."
- Teks: "Getting the treatment you need should be clear, simple, and centered around YOU. That's our commitment." / "We make it easy to access the care you deserve, with personalized attention and a welcoming approach every step of the way."
- Tombol: "Learn More".
- "Compassionate care, tailored to YOU." / "We're cutting through the complexities of healthcare, simplifying your journey to better health."
- MISSION: "To provide first class healthcare that puts YOU first."
- VISION: "Through robust physician partnerships become a nationwide leader in compassionate, quality healthcare focused on the patient and available to everyone."
- VALUES: "Service", "Respect", "Leadership" — masing-masing dengan paragraf; isi paragraf TIDAK tercatat verbatim di laporan, jadi tidak dikarang; hanya heading yang ditulis.
- CTA: "Ready to transform healthcare? Join the Alder Health Nine team and be a part of the change!" Tombol: "Join Our Team".

### 7.5 News — detail

- Judul: "Newsroom | Alder Health Nine".
- H1: "News".
- Tab filter: "Everything", "In the News", "Press Releases", "Podcasts", "Blog".
- Item unggulan: "Press Releases // October 29, 2026 — Alder Health Nine Appoints Mia Stillman as Chief People Officer — Mia Stillman has joined Alder Health Nine as its new Chief People Officer." Tombol: "Read Article".
- Item lain yang terlihat:
  - 29 Okt 2026 — "Alder Health Nine Appoints Mia Stillman As Chief People Officer"
  - 19 Okt 2026 — "Alder Health Nine Appoints Minesh Mistry As Chief Financial Officer"
  - 3 Feb 2026 — "Alder Health Nine Appoints Dr. Todd Albert As Chief Medical Officer"
  - Podcast 6 Mar 2026 — "Alder Health Nine X General Atlantic X Hospital For Special Surgery Discussion"
  - Podcast 6 Nov 2025 — "Alder Health Nine X CapExpert Discussion"
  - Podcast 20 Jun 2025 — "Facility Leads Update"
  - Podcast 18 Okt 2024 — "Surgery Center And Surgical Hospital Trends"
  - In the News 3 Agu 2024 — "Healthgrades Reveals Top U.S. Hospitals For Patient Safety In 2024"
  - In the News 14 Mei 2024 — "200+ Best Orthopedic ASCs: US News"
- Tombol "Show more posts" dan "Have a media request? Send Your Request" (mailto:hello@alderhealthnine.example).
- Halaman News menampilkan podcast dengan teks "Listen now:" tapi tidak ada player audio/video di halaman listing.

### 7.6 Coming Soon — detail

- Judul: "Providers Coming Soon | Alder Health Nine".
- H1: "Coming soon!" ("soon!" dengan underline kuning coretan tangan.)
- Teks: "Our provider information is coming soon. Stay tuned for updates!"
- Tombol: "Back to homepage".
- Tanpa daftar provider dan tanpa form.

### 7.7 Not Found (/contact) — detail

- H1: "Oh no."
- Teks: "Looks like this page doesn't exist, sorry. That button below seems pretty important right about now."
- Tombol: "Back to homepage".
- TIDAK ada halaman Contact mandiri: tidak ada link "Contact" / "Contact Us" di header, ketiga menu dropdown, atau footer.

### 7.8 Harga / mata uang

- TIDAK ADA. Tidak ada harga, tanda $, simbol atau kode mata uang di homepage atau halaman Locations, About, atau News (pencarian "$" di homepage tidak ada hasil).
- Satu-satunya angka: "14 Locations" dan "200k Patients since 2017."
- Link footer "Price Transparency" terlihat, tapi tidak ada harga yang ditampilkan di halaman yang dikunjungi.

## 8. KOMPONEN & INTERAKSI

### §8A — Gerakan individual

Ringkasan §8A: Terdokumentasi: 15 gerakan. Belum teramati: 16 gerakan/elemen. Tidak ada di situs: 9 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Dropdown "About Alder Health Nine" | Hover menu "About Alder Health Nine" | Dropdown terbuka: 5 item (About Alder Health Nine, What to Expect, Leadership, Physician Partners, Careers) beserta deskripsinya | tidak tercatat | V |
| V2 | Dropdown "Locations" | Hover menu "Locations" | Dropdown terbuka: "All Locations" + 14 nama fasilitas | tidak tercatat | V |
| V3 | Dropdown "News" | Hover menu "News" | Dropdown terbuka: All News, Alder Health Nine in the News, Press Releases, Podcast — Beyond Bones and Muscles, Blog | tidak tercatat | V |
| V4 | Carousel testimoni — "Next slide" | Klik "Next slide" | Carousel maju ke kartu berikutnya (7 kartu, 3 terlihat sekaligus) | 0,8 dtk (Swiper speed: 800, loop true, tanpa autoplay) | V |
| V5 | Carousel testimoni — "Previous slide" | Klik "Previous slide" | Carousel mundur ke kartu sebelumnya | 0,8 dtk (Swiper speed: 800, loop true, tanpa autoplay) | V |
| V6 | Hero fade-in lambat (load pertama) | Load pertama | Headline hero dan logo tidak terlihat di screenshot pertama; gambar masih pending setelah 10 detik; di reload 1 dan 2 hero langsung termuat penuh | tidak tercatat | V |
| V7 | Underline kuning coretan tangan — hero "our priority" | Muat halaman | Underline kuning coretan tangan di bawah "our priority" | tidak tercatat | V |
| V8 | Underline kuning coretan tangan — mission "YOU" | Scroll ke section Mission | Underline kuning coretan tangan di bawah "YOU" | tidak tercatat | V |
| V9 | Underline kuning coretan tangan — Locations "creating" | Muat halaman Locations | Underline kuning coretan tangan di bawah "creating" | tidak tercatat | V |
| V10 | Underline kuning coretan tangan — Coming soon "soon!" | Muat halaman Coming soon | Underline kuning coretan tangan di bawah "soon!" | tidak tercatat | V |
| V11 | Section muncul saat scroll | Scroll halaman | Section muncul saat memasuki tampilan | tidak tercatat | V |
| V12 | Header tidak sticky | Scroll ke bawah | Header hilang saat scroll ke bawah, muncul lagi di atas | tidak tercatat | V |
| V13 | Tombol "See Our Providers" (semua) | Klik tombol | Mengarah ke https://alderhealthnine.example | tidak tercatat | V |
| V14 | Tombol header "Get Started" | Klik tombol | Mengarah ke https://alderhealthnine.example | tidak tercatat | V |
| V15 | Link "Send Your Request" (halaman News) | Link terlihat | Mengarah ke mailto:hello@alderhealthnine.example | tidak tercatat | V |
| B1 | Link back-to-top "↑" | Klik "↑" | Kembali ke atas halaman — perilaku klik tidak diuji saat observasi | tidak tercatat | B |
| B2 | Tombol hero "About Alder Health Nine" | Klik tombol | Tujuan tidak terverifikasi (tidak diklik saat observasi) | tidak tercatat | B |
| B3 | Tombol "See Our Locations" | Klik tombol | Tujuan tidak terverifikasi (tidak diklik saat observasi) | tidak tercatat | B |
| B4 | Tab filter Locations ("All Locations", "Texas", "Florida") | Klik tab | Perilaku filter — tidak diklik saat observasi | tidak tercatat | B |
| B5 | Tab filter News ("Everything", "In the News", "Press Releases", "Podcasts", "Blog") | Klik tab | Perilaku filter — tidak diklik saat observasi | tidak tercatat | B |
| B6 | Tombol "Show more posts" (News) | Klik tombol | Perilaku memuat lebih banyak — tidak diklik saat observasi | tidak tercatat | B |
| B7 | Tombol "Read Article" (News unggulan) | Klik tombol | Tujuan artikel — tidak dibuka saat observasi | tidak tercatat | B |
| B8 | Tombol "Learn More" (About) | Klik tombol | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B9 | Tombol "Join Our Team" (About) | Klik tombol | Tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B10 | Tombol "Back to homepage" (Coming soon / Not Found) | Klik tombol | Tujuan — tidak diklik saat observasi | tidak tercatat | B |
| B11 | Link footer ("Terms of Service", "Privacy Policy", "Price Transparency", "Vendor Endorsement", "Alder Health Nine Spine") | Klik link | Isi halaman tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B12 | Link submenu dropdown ("What to Expect", "Leadership", "Physician Partners", "Careers", item News) | Klik link | Isi halaman tujuan — tidak dibuka saat observasi | tidak tercatat | B |
| B13 | Hover effect pada link/tombol | Hover | Efek hover — tidak diuji | tidak tercatat | B |
| B14 | Auto-rotation carousel testimoni | Waktu berlalu | Tidak ada auto-rotation yang teramati selama kunjungan | tidak tercatat (tidak ada autoplay — config Swiper hanya speed 800 + loop) | B |
| B15 | Durasi persis fade-in hero load pertama | Load pertama | Tidak diukur dengan stopwatch | tidak tercatat | B |
| B16 | Banner cookie untuk pengunjung/region/sesi lain | Kunjungan lain | Tidak ada yang muncul di sesi ini, tapi tidak membuktikan banner tidak pernah muncul | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader, spinner, layar logo, persentase, atau teks loading di load pertama maupun 2 reload | — | X |
| X2 | Elemen video / autoplay / tombol play / kontrol video | — | Tidak ada elemen video, tombol play, kontrol, atau durasi di homepage, Locations, About, News | — | X |
| X3 | Banner cookie / consent | — | Tidak ada banner cookie/consent di halaman mana pun yang dikunjungi | — | X |
| X4 | Pop-up / modal | — | Tidak ada pop-up atau modal di halaman mana pun yang dikunjungi | — | X |
| X5 | Form newsletter / signup | — | Tidak ada form newsletter/signup di halaman mana pun yang dikunjungi | — | X |
| X6 | Halaman Contact mandiri | — | Tidak ada halaman Contact; /contact mengembalikan halaman Not Found; tidak ada link Contact di navigasi/footer | — | X |
| X7 | Harga / tanda mata uang | — | Tidak ada harga, tanda $, simbol atau kode mata uang di halaman yang dikunjungi | — | X |
| X8 | Kotak search di header | — | Tidak ada kotak search di header | — | X |
| X9 | Sign-in / cart di header | — | Tidak ada sign-in atau cart di header | — | X |

Catatan §8A: V = terdokumentasi (teramati di laporan inspeksi), B = belum teramati, X = tidak ada di situs. Durasi/Easing V4, V5, B14 diisi dari inspeksi terminal 27 Nov 2026 (lihat section "INSPEKSI TERMINAL — NILAI CSS TERUKUR" di prompt-final); baris lain tetap "tidak tercatat" karena nilainya tidak ada di CSS/HTML.

## 9. ALUR

- Navigasi header: hover "About Alder Health Nine" / "Locations" / "News" → dropdown terbuka → klik item (tujuan submenu tidak dibuka saat observasi, kecuali "All Locations" / halaman Locations, About, News yang memang dikunjungi).
- Tombol provider: klik "See Our Providers" (homepage SPINE / ORTHOPEDICS / CTA akhir, atau Locations) atau "Get Started" (header) → /coming-soon ("Coming soon!", tanpa daftar provider, tanpa form).
- Testimoni: klik "Next slide" / "Previous slide" → carousel bergeser (7 kartu, 3 terlihat sekaligus); auto-rotation tidak teramati.
- Kontak media: halaman News → "Have a media request? Send Your Request" → mailto:hello@alderhealthnine.example.
- Kontak umum: tidak ada halaman Contact; /contact → halaman "Not Found" ("Oh no.").
- Lokasi: halaman Locations → tab filter "All Locations" / "Texas" / "Florida" (perilaku klik tidak diuji); 14 fasilitas tercantum.
- Tidak ada alur pembelian, sign-in, form, atau checkout — tidak ada di situs.

## 10. RESPONSIF

- Hanya viewport desktop 1919×998 yang diobservasi.
- Layout mobile, tablet, dan perilaku menu responsif: tidak terverifikasi — tidak ditebak, tidak diisi asumsi.

## 11. YANG TIDAK ADA

- Tidak ada loader/preloader di load pertama maupun 2 reload.
- Tidak ada video di homepage, Locations, About, atau News. Hero dan foto section adalah gambar diam.
- Tidak ada banner cookie/consent, pop-up, modal, atau form di halaman mana pun yang dikunjungi.
- Tidak ada halaman Contact mandiri; /contact → 404 "Oh no."
- Tidak ada harga, tanda $, simbol/kode mata uang, kotak search, sign-in, atau cart.
- Tidak ada daftar provider di /coming-soon dan tidak ada player audio/video di halaman listing News.

## 12. YANG BELUM PASTI / ANOMALI

- TIDAK ada halaman Contact: /contact → halaman "Not Found". Replika JANGAN membuat halaman Contact; buat halaman not-found.html untuk /contact. Apakah halaman Contact ada di URL lain (mis. /contact-us): tidak terverifikasi.
- Semua tombol "See Our Providers" dan tombol header "Get Started" mengarah ke /coming-soon — replika meniru ini apa adanya; tidak ada daftar provider yang dibangun.
- Hero load pertama lambat muncul: headline dan logo tidak terlihat di screenshot pertama, gambar masih pending setelah menunggu 10 detik; reload 1 dan 2 langsung termuat penuh. Fade-in lambat load pertama tidak diukur dengan stopwatch — dicatat jujur, bukan angka.
- Tidak ada harga, video, atau cookie banner di halaman yang dikunjungi; apakah banner cookie muncul untuk pengunjung/region/sesi lain tidak bisa dibuktikan.
- Artikel berita individual, episode podcast, halaman provider, "What to Expect", "Leadership", "Physician Partners", "Careers", dan link footer (Terms of Service, Privacy Policy, Price Transparency, Vendor Endorsement, Alder Health Nine Spine) tertaut tapi TIDAK dibuka — isinya tidak terverifikasi, jangan bangun isinya.
- Teks penuh beberapa paragraf/testimoni terpotong di tampilan browser (ditandai "…" di §7.2) — disalin apa adanya dengan pemotongan yang sama.
- Paragraf VALUES di halaman About ("Service", "Respect", "Leadership") TIDAK tercatat verbatim di laporan — hanya heading yang ditulis, isinya tidak dikarang.
- Alamat dan nomor telepon hanya tercatat verbatim untuk 3 fasilitas (Plano, Delray Beach, Bellaire) plus satu contoh Houston ("Houston Premier Surgery Center at LNHSH, 8731 Katy Freeway, Suite 350, (281) 930-6500") yang hubungannya dengan "Alder Health Nine North Houston Surgical Hospital" tidak terverifikasi; 11 fasilitas lainnya hanya nama + negara bagian (Texas) yang terverifikasi — alamat/teleponnya tidak tercatat, tidak dikarang.
- Hitungan fasilitas: laporan menyebut 14 fasilitas. Daftar di §7.3 berjumlah 14 nama (mengikuti dropdown Locations). Contoh Houston "Houston Premier Surgery Center at LNHSH" dicatat terpisah sebagai contoh verbatim halaman Locations karena hubungannya dengan "Alder Health Nine North Houston Surgical Hospital" tidak terverifikasi — tidak digabung paksa, tidak dihitung ganda.
- Layout mobile/tablet/sign-in tidak dicek; tidak ada sign-in yang terlihat di halaman yang dikunjungi.
- Ikon sosial LinkedIn tercantum dua kali di data halaman — dicatat apa adanya; replika menampilkan satu ikon LinkedIn.
- Warna hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.
