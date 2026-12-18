# Spesifikasi Replika — Julian Weber East (#127)

- URL situs: https://julianwebereast.example
- JENIS SITUS: Agensi desain & development — company profile / portofolio agensi (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop, 09:23–09:30 UTC / 12:23–12:30 +03)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch26-2026-11-26.md`, section Julian Weber East
- Catatan: nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Julian Weber East
- URL: https://julianwebereast.example
- Jenis situs: Agensi desain & development full-service (banyak halaman)
- Judul halaman homepage: "Julian Weber East - Design & Development Agency"
- Tanggal observasi: 26 November 2026
- Deskripsi singkat (dari situs): "Julian Weber East is the full-service innovation crew that builds your brand, product, and website right the first time."

## 2. PETA SITUS

Banyak halaman. URL yang dicek live: homepage, /pricing (404), /about, /blog, /contact, /careers (redirect ke domain terpisah).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://julianwebereast.example | Logo / link home |
| Work ("All work") | https://julianwebereast.example | Link header "Work" / footer "All work" |
| About | https://julianwebereast.example | Link header "About" / footer "About us" |
| Blog | https://julianwebereast.example | Link footer "About us" — Blog |
| Contact | https://julianwebereast.example | Tombol "Let's Chat" / footer "Contact" — "Hire us" |
| Careers | https://julianwebereast.example (redirect dari https://julianwebereast.example) | Link footer "About us" — Careers |
| 404 (halaman tidak ditemukan) | https://julianwebereast.example (mengembalikan 404 situs) | — |
| Testimonials | https://julianwebereast.example (anchor di homepage) | Link footer "About us" — Testimonials |
| Contoh halaman service | https://julianwebereast.example (Product Design) | Link "Learn more" di accordion Services |

Halaman utama untuk ditiru dulu: homepage + work, about, blog, contact, careers, dan halaman 404.
Halaman di balik login / paywall: tidak ada halaman sign-in / log-in yang ter-link di situs.
Catatan: /pricing TIDAK ada — mengembalikan halaman 404 situs, tanpa redirect.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):

- Latar utama: putih — latar sebagian besar halaman
- Teks utama: hitam / abu sangat gelap — headline dan teks isi
- Aksen kuning: kuning cerah — tombol pill "Let's Chat", tombol "▶ Play reel", garis bawah kata "people-first", "smile", "open", "Blog", tanda tangan/tangan besar di CTA akhir
- Panel hitam: hitam — section Services dan CTA akhir
- Teks di panel hitam: putih — heading dan teks di panel hitam
- Marquee sapaan footer: abu-abu besar — "Julian Weber East. Hiya. Howdy. Bonjour. Hola."
- Tombol sekunder: pill putih — tombol "Services" di hero
- Garis pemisah: abu-abu terang — pembatas antar-section / footer

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, berat bold — headline besar (mis. "From idea to launch, we've got you covered.")
- Font isi: sans-serif, berat regular — subtext dan paragraf
- Font label / eyebrow: sans-serif, berat medium — label kecil dan tag (mis. tag PROCESS di blog)
- Ukuran relatif: H1 hero sangat besar, beberapa baris, rata kiri; H2 section besar; teks isi ukuran sedang
- Alignment: hero rata kiri; sebagian besar section rata kiri; CTA akhir rata kiri
- Line-height: longgar pada headline, normal pada teks isi
- Penekanan: kata "people-first", "smile", "open", dan "Blog" digarisbawahi kuning

## 5. LAYOUT UMUM

- Container dengan padding sisi; section penuh lebar dengan latar hitam pada section Services dan CTA akhir
- Header satu baris: logo kiri, menu tengah, tombol "Let's Chat" kanan
- Grid Work: kartu-kartu proyek dalam grid
- Radius sudut: pill (sangat bulat) pada tombol "Let's Chat" dan "Services"; sudut kecil pada kartu
- Bayangan: lembut pada kartu proyek

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://julianwebereast.example)
1. Header (logo "Julian Weber East"; "Work", "Services" (dropdown), "Solutions" (dropdown), "About"; tombol pill kuning "Let's Chat")
2. Hero (H1, subtext, tombol "▶ Play reel" + pill putih "Services", kolase 6 gambar proyek di kanan)
3. Marquee logo klien (bergulir)
4. Grid Work — heading "Our work" (8 kartu + tombol "View all projects")
5. Services (panel hitam, heading + accordion 9 service)
6. "How we work" (3 langkah bernomor 01–03 + tombol "Let's start a project")
7. "How you can work with us" / "Which model fits you best?" (3 model + tombol "Get in touch")
8. Testimoni (anchor /#testimonials, grid statis 3 testimoni)
9. CTA akhir (panel hitam, "Let's make something great together.", tombol "Let's Chat", email hello@julianwebereast.example)
10. Marquee sapaan footer (bergulir)
11. Footer (4 kolom + sosial + badge Shotboard + baris bawah)

### 6.2 Work — https://julianwebereast.example
- Halaman "All work". Isi detail halaman ini tidak dibuka saat observasi; replika menampilkan grid 8 proyek yang sama seperti di homepage (lihat §7.2 dan §12).

### 6.3 About — https://julianwebereast.example
1. Header
2. Heading "It starts with a handshake and ends with a smile." + intro
3. "Our mission"
4. "Our core values" (6 nilai)
5. CTA "Want to be a part of projects like this?" + "Let's Chat"
6. Footer

### 6.4 Blog — https://julianwebereast.example
1. Header
2. Heading "From the Blog"
3. Artikel unggulan
4. Filter pill (ALL, AI, ANNOUNCEMENTS, BRAND, EDUCATION, PROCESS, PRODUCT, TEAM)
5. Daftar 7 artikel lain
6. Footer

### 6.5 Contact — https://julianwebereast.example
1. Header
2. Heading "Our hotline is open." + intro
3. Form kontak (kiri) + kartu samping (kanan)
4. Footer

### 6.6 Careers — https://julianwebereast.example (redirect dari /careers)
1. Heading "Julian Weber East! Nice to meet you!"
2. Daftar 1 pekerjaan: "Product Manager"
3. Halaman detail pekerjaan (https://julianwebereast.example)
4. Footer "Powered by Hirewell"

### 6.7 404 — https://julianwebereast.example
1. Header
2. H1 "404", H2 "This page doesn't exist", teks penjelasan, tombol "Go Home"
3. Footer

## 7. PER SECTION

### 7.1 Header (semua halaman)
- Logo: "Julian Weber East" (teks, kiri)
- Menu: "Work", "Services" (tombol dropdown), "Solutions" (tombol dropdown), "About"
- Tombol: pill kuning "Let's Chat"
- Dropdown "Services" dan "Solutions" TIDAK terbuka saat diklik/hover — isinya tidak tercatat.

### 7.2 Homepage — Hero
- H1: "From idea to launch, we've got you covered."
- Subtext: "Julian Weber East is the full-service innovation crew that builds your brand, product, and website right the first time."
- Tombol: kuning "▶ Play reel" dan pill putih "Services"
- Sisi kanan hero: kolase enam gambar proyek, berlabel Lumen Outdoor, Sorrel Summer Camp, Tavira, Carrousel Labs, Omniglyph, dan Marvel Kinetics. Gambar asli diganti blok/panel berlabel di replika.
- Tombol "Play reel" membuka modal dialog berjudul "Video" berisi embed video-host. Video diputar setelah diklik, tanpa speech (senyap/musik); durasi dan judul TIDAK terlihat. Replika memakai panel berlabel yang membuka modal berlabel, BUKAN elemen video dan BUKAN iframe video-host.

### 7.3 Homepage — Marquee logo klien
- Marquee BERGULIR (logo digandakan untuk loop): Lumen Outdoor, Carrousel Labs, Tavira, Chatterbox, Meridia Health, Sorrel, Marvel Kinetics, Eventlift, Stepline One, Omniglyph, Zinnia, Draftwise, Metaform, Searchly, Streamly, Tunewave, Aerwell, Maker Southward.
- Durasi/kecepatan tidak tercatat.

### 7.4 Homepage — Grid Work
- Heading: "Our work"
- Kartu (judul — tag):
  - "Lumen Outdoor" — Design, Branding
  - "Carrousel Labs" — Product Design, Engineering
  - "Stepline One" — Product Design, Engineering
  - "Sorrel Summer Camp" — Branding, Web Design
  - "Tavira" — Product Design, Engineering
  - "Omniglyph" — Product Design, Animation
  - "Marvel Kinetics" — Product Design, Engineering
  - "Zinnia" — Product Design, Engineering
- Tombol: "View all projects"
- Halaman work individual TIDAK dibuka — isinya tidak tercatat.

### 7.5 Homepage — Services (panel hitam)
- Heading: "We create people-first digital experiences..." ("people-first" digarisbawahi kuning)
- Accordion 9 service, masing-masing dengan link "Learn more": Product Design, Engineering, AI Transformation, Strategy, Branding, Web Design, Illustration, Animation, QA.
- Hanya Product Design yang diperluas penuh: "Transform ideas into tangible solutions. We collaborate with your team to design user-friendly, functional, and visually stunning products that meet business objectives and enhance user experiences."
- Kedelapan deskripsi lain HANYA kalimat pembukanya yang tercatat (kelanjutannya tidak tercatat — jangan dikarang):
  - Engineering — "Julian Weber East's experienced engineers bring your ideas to life..."
  - AI Transformation — "We leverage cutting-edge AI technologies to..."
  - Strategy — "We help you define and achieve your goals with..."
  - Branding — "We craft memorable brand identities that resonate..."
  - Web Design — "We design and build beautiful, user-friendly websites..."
  - Illustration — "Our talented illustrators create custom artwork..."
  - Animation — "We bring your ideas to life with dynamic animations..."
  - QA — "Our dedicated QA team ensures your products meet..."
- Angka yang terlihat hanya di dalam screenshot aplikasi klien di panel Product Design (BUKAN harga Julian Weber East — hanya contoh di dalam screenshot): "$52,896.64", "$2,958.20", "$262.54", "$142.62", dan "$10k". Angka-angka ini dilabeli jelas sebagai contoh di dalam screenshot aplikasi klien.

### 7.6 Homepage — "How we work"
- "01 Listen & Learn" — "We start by diving deep into your business, market, and audience to uncover what makes you tick."
- "02 Design & Build" — "We transform insights into tangible designs and experiences that bring your vision to life."
- "03 Launch & Grow" — "We test, refine, and launch your project, then support you as it grows and evolves."
- Tombol: "Let's start a project"

### 7.7 Homepage — "How you can work with us"
- Heading: "How you can work with us" / "Which model fits you best?"
- "Dedicated Team" — "A dedicated team of experts focused solely on your project, delivering consistent progress and results."
- "Project-Based" — "Perfect for one-off projects with a clear scope and timeline. We deliver a polished product on time and on budget."
- "Staff Augmentation" — "Augment your in-house team with our skilled designers and developers, seamlessly integrating into your workflow."
- Tombol: "Get in touch"

### 7.8 Homepage — Testimoni (anchor /#testimonials, grid statis)
- Mara Robbins, Lumen Outdoor — "They worked hard to understand our brand and delivered a website that exceeded our expectations. Their professionalism and expertise made the entire process smooth and enjoyable."
- Diego Del Monte, Meridia Health — "From day one, Julian Weber East understood our vision and brought it to life with exceptional creativity and precision."
- Jules, Chatterbox — "The Julian Weber East team is an absolute pleasure to work with. They quickly understood our goals, took ownership of the process, and delivered a clean, professional site on schedule. Communication was great throughout, and we highly recommend them."

### 7.9 Homepage — CTA akhir (panel hitam)
- Teks: "Let's make something great together." (dengan tanda tangan/tangan kuning besar)
- Tombol: "Let's Chat"
- Email: hello@julianwebereast.example

### 7.10 Homepage — Marquee sapaan footer
- Marquee BERGULIR (abu-abu besar): "Julian Weber East. Hiya. Howdy. Bonjour. Hola." (diulang dua kali)
- Durasi tidak tercatat.

### 7.11 Footer (semua halaman)
- Kolom "Our services": Product Design, Engineering, AI Transformation, Strategy, Branding, Web Design, Illustration, Animation, QA
- Kolom "Our work": Lumen Outdoor, Carrousel Labs, Stepline One, Sorrel Summer Camp, "All work"
- Kolom "About us": Blog, Testimonials, Careers
- Kolom "Contact": "Hire us"
- Sosial: Shotboard, Photogram, Chirp, ProNet, FaceSpace
- Badge: "Shotboard Top Product Design Company" / "Shotboard SELECT"
- Baris bawah: "© Copyright 2026 Julian Weber East" · "Terms" · "Privacy Policy" · "Cookie Policy"
- Tidak ada alamat email atau nomor telepon di footer itu sendiri.

### 7.12 About — https://julianwebereast.example
- Judul halaman: "About Us | Julian Weber East"
- Heading: "It starts with a handshake and ends with a smile." ("smile" digarisbawahi kuning.)
- Intro: "We're a creative partner to startups and Fortune-scale enterprises alike—focused on design, development, and doing great work together."
- "Our mission": "At Julian Weber East, our mission is clear: harness the transformative power of design to drive positive change. We are committed to creating digital experiences that push the boundaries of creativity to deliver, beautiful brands, websites, and products."
- "Our core values" (6 nilai, masing-masing dengan paragraf pendek — paragrafnya diringkas, teks lengkapnya tidak tercatat verbatim): Believe; Humbly confident; Servant's heart; Collaboration; Creative excellence; Quality.
- CTA: "Want to be a part of projects like this?" / "We love working with good people. Together, we can turn your next project into a reality." / "Let's Chat"

### 7.13 Blog — https://julianwebereast.example
- Judul halaman: "Blog | Julian Weber East"
- Heading: "From the Blog" ("Blog" digarisbawahi)
- Artikel unggulan: "Making the Humans Behind the Work More Visible" — tag PROCESS, deskripsi: "Director's Cut shows what gets lost between the first conversation and the finished case study: the people, decisions and breakthroughs that shaped the work." — Jonah Eckert, "5 min read"
- Filter pill: ALL, AI, ANNOUNCEMENTS, BRAND, EDUCATION, PROCESS, PRODUCT, TEAM
- Tujuh artikel lain (hanya judul/tag yang tercatat; deskripsi lengkap tidak tercatat kecuali yang dicatat di bawah):
  - "Why We Built Eventlift" (PRODUCT) — "After 15 years running Maker Southward, we knew event platforms better than most..."
  - "Brand + Product in One Partner: When an Integrated Team Wins" (BRAND)
  - "Great Work Isn't Enough" (TEAM)
  - "Huggin' Necks, Breakin' Bread, and Building Something New — Maker Southward 2026 Recap" (TEAM)
  - "You're Not Designing, You're Solving Problems" (EDUCATION)
  - "Clarity Creates Calm: Why Clients Ask Fewer Questions When the Process is Visible" (EDUCATION)
  - "Powered by AI, Made by Humans: How to Adopt AI Without Losing What Makes Your Business Work" (AI)

### 7.14 Contact — https://julianwebereast.example
- Judul halaman: "Contact | Julian Weber East"
- Heading: "Our hotline is open." ("open" digarisbawahi)
- Intro: "Your company is ready for big moves and we are here for it. Fill out the form to get the conversation started."
- Form (tidak diisi, tidak dikirim):
  - First Name * (placeholder "Jane")
  - Last Name * (placeholder "Smith")
  - Email * (placeholder "hello@julianwebereast.example")
  - Company Name (placeholder "Acme Inc.")
  - "Tell us about your project *" (textarea, placeholder "Describe your project, goals, and any relevant details...")
  - Budget * (tombol pill: "$20k & under", "$20k - $50k", "$50k - $100k", "$100k - $250k", "$250k & up")
  - Timeline * (dropdown, placeholder "Select a timeline"; opsi: "ASAP / Within weeks", "1–3 months", "3–6 months", "6+ months", "I'm not sure")
  - "How did you hear about us?" (dropdown, placeholder "Select an option"; opsi: "A friend referred me", "I know someone at Julian Weber East", "Web search", "Social Media", "ProNet", "Shotboard", "I found you online", "Other")
  - Tombol submit: "Submit"
- Kartu samping: "Have more questions?" — tombol "Schedule a free consultation"; "Want to join the Julian Weber East team?" — link "All Positions"

### 7.15 Careers — https://julianwebereast.example
- /careers redirect ke https://julianwebereast.example ("Jobs at Julian Weber East", powered by Hirewell)
- Heading: "Julian Weber East! Nice to meet you!"
- Hanya satu pekerjaan: "Product Manager" — "Full-time", "US", "Remote", "Posted September 3, 2026", tombol "View job"
- TANPA gaji di listing maupun di halaman detail.
- Detail pekerjaan: pengalaman 2–4 tahun; "You've taken a product, or a major feature, from 0 to 1"; issue trackers; AI tooling
- Benefit: unlimited paid time off; "4 day client work weeks"; 1 minggu paid holiday rest di akhir tahun; health insurance; "401k Plan & matching"; paid parental/adoption/caregiver leave; education & conference budget
- Batasan remote: "Workday must overlap by at least 5 hours with Denver, CO, USA"; "Must be a resident of United States"
- Tombol: "Subscribe", "View jobs", "Apply now" (area form aplikasi menampilkan "Loading form..." — tidak dibuka/diisi)
- Footer: "Powered by Hirewell — Hirewell is the leading hiring platform and applicant tracking system for growing businesses."

### 7.16 404 — https://julianwebereast.example
- Judul halaman: "Page Not Found | Julian Weber East"
- H1: "404"
- H2: "This page doesn't exist"
- Teks: "The page you're looking for may have been moved or no longer exists. Head back home to find what you need."
- Tombol: "Go Home"

## 8. KOMPONEN & INTERAKSI

- Header: logo + menu + tombol "Let's Chat". Dropdown "Services"/"Solutions" tidak terbuka saat diklik/hover (isinya tidak tercatat).
- Hero: tombol "▶ Play reel" membuka modal dialog "Video" (video diputar setelah diklik); tombol "Services" (pill putih).
- Marquee logo klien: bergulir horizontal, set digandakan untuk loop.
- Grid Work: kartu statis; tombol "View all projects".
- Accordion Services: 9 item; hanya Product Design yang teramati dalam keadaan diperluas penuh; 8 lainnya hanya kalimat pembuka yang tercatat.
- Testimoni: grid statis 3 kartu, tanpa panah/rotasi.
- Marquee sapaan footer: bergulir horizontal.
- Modal "Video": dialog berjudul "Video", latar redup, tombol "Close".
- Form Contact: field-field seperti §7.14; tidak diisi/dikirim saat observasi.
- Filter Blog: pill ALL, AI, ANNOUNCEMENTS, BRAND, EDUCATION, PROCESS, PRODUCT, TEAM; perilaku filter tidak diuji saat observasi.
- Hover: tombol nav "Services" mendapat latar abu-abu saat hover.
- Scroll: section terungkap saat halaman di-scroll; hero H1 dan kolase fade/slide masuk saat load.
- Tidak ada loader, tidak ada cookie banner, tidak ada elemen video di DOM.

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee logo klien bergulir horizontal (set logo digandakan untuk loop) | Saat halaman tampil | Logo bergeser horizontal terus-menerus; posisi logo berbeda di screenshot berurutan | tidak tercatat | V |
| 2 | Marquee sapaan footer "Julian Weber East. Hiya. Howdy. Bonjour. Hola." bergulir horizontal | Saat halaman tampil | Teks abu-abu besar bergeser horizontal terus-menerus; diulang dua kali | tidak tercatat | V |
| 3 | Hero H1 dan kolase gambar fade/slide masuk saat load | Saat halaman dimuat | Area hero tampak kosong/putih di capture pertama, lalu H1 dan kolase terlihat sesaat kemudian | tidak tercatat | V |
| 4 | Section terungkap saat scroll (scroll-reveal) | Scroll | Section-section muncul saat halaman di-scroll | tidak tercatat | V |
| 5 | Video showreel diputar di dalam modal "Video" setelah "Play reel" diklik | Klik tombol "▶ Play reel" | Frame berubah antar capture (dashboard UI, lalu tipografi warna-warni); tanpa speech (senyap/musik); tidak autoplay saat load | tidak tercatat | V |
| 6 | Hover state tombol nav "Services" | Hover | Tombol mendapat latar abu-abu saat hover | tidak tercatat | V |
| 7 | Dropdown Contact "Timeline" dan "How did you hear about us?" terbuka dan menampilkan opsi | Klik dropdown | Daftar opsi tampil (Timeline: 5 opsi; How did you hear: 8 opsi); tidak ada opsi yang dipilih | tidak tercatat | V |
| 8 | Dropdown header "Services" | Klik / hover (tidak terbuka saat observasi) | Menu tidak terbuka saat diklik/hover; isinya tidak tercatat | tidak tercatat | B |
| 9 | Dropdown header "Solutions" | Klik / hover (tidak terbuka saat observasi) | Menu tidak terbuka saat diklik/hover; isinya tidak tercatat | tidak tercatat | B |
| 10 | Accordion Services — memperluas 8 service selain Product Design | Klik item accordion (tidak diklik saat observasi) | Hanya Product Design yang teramati diperluas penuh; deskripsi lengkap 8 service lain tidak tercatat | 200ms ease-out (accordion-down/up, CSS) | B |
| 11 | Filter pill Blog (ALL, AI, ANNOUNCEMENTS, BRAND, EDUCATION, PROCESS, PRODUCT, TEAM) | Klik pill (tidak diklik saat observasi) | Perilaku filter dan hasil setelah klik tidak terverifikasi | tidak tercatat | B |
| 12 | Umpan balik submit form Contact | Submit form (tidak diisi/dikirim saat observasi) | Pesan sukses / perilaku setelah submit tidak terverifikasi | tidak tercatat | B |
| 13 | Pemilihan pill Budget di form Contact | Klik pill (tidak diklik saat observasi) | State terpilih setelah klik tidak terverifikasi | tidak tercatat | B |
| 14 | Link "View all projects" dan kartu Work individual | Klik link/kartu (tidak diklik saat observasi) | Halaman /work dan halaman case study individual tidak dibuka; isinya tidak terverifikasi | tidak tercatat | B |
| 15 | Link "Schedule a free consultation" di Contact | Klik link (tidak diklik saat observasi) | Tujuan link tidak terverifikasi | tidak tercatat | B |
| 16 | Form "Apply now" di careers | Klik tombol (tidak dibuka saat observasi) | Area form hanya menampilkan "Loading form..."; isi form tidak terverifikasi | tidak tercatat | B |
| 17 | Tombol "Subscribe" di situs careers | Klik tombol (tidak diklik saat observasi) | Perilaku setelah klik tidak terverifikasi | tidak tercatat | B |
| 18 | Link "Learn more" tiap service (halaman service individual) | Klik link (tidak diklik saat observasi) | Hanya pola URL Product Design (/services/product) yang tercatat; halaman service individual lain tidak dibuka | tidak tercatat | B |
| 19 | Scroll ke anchor Testimonials (/#testimonials) | Klik link footer "Testimonials" (tidak diklik saat observasi) | Perilaku scroll ke anchor tidak terverifikasi | tidak tercatat | B |
| 20 | Loader / preloader | Saat halaman dimuat | Tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 21 | Elemen video di DOM | — | Tidak ada elemen video yang ditemukan di DOM halaman mana pun | tidak tercatat | X |
| 22 | Cookie banner / consent banner | — | Tidak ada cookie banner, pop-up, atau modal newsletter yang muncul di halaman mana pun | tidak tercatat | X |
| 23 | Autoplay video saat load halaman | Saat halaman dimuat | Video showreel tidak autoplay; hanya diputar setelah "Play reel" diklik | tidak tercatat | X |
| 24 | Counter animasi (angka menghitung naik) | — | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 25 | Carousel berputar otomatis / rotasi testimoni | — | Testimoni adalah grid statis tanpa panah/rotasi; tidak ada carousel otomatis yang teramati | tidak tercatat | X |
| 26 | Efek kursor kustom | Gerakan kursor | Tidak ada perilaku kursor kustom yang teramati | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 19 gerakan.

## 9. ALUR

### 9.1 Menonton showreel
1. Klik tombol "▶ Play reel" di hero.
2. Modal dialog berjudul "Video" terbuka (latar redup).
3. Video video-host diputar di dalam modal (tanpa speech; durasi/judul tidak terlihat).
4. Tutup dengan tombol "Close".

### 9.2 Mengirim form Contact (tidak dilakukan saat observasi)
1. Isi First Name*, Last Name*, Email*, Company Name, "Tell us about your project *".
2. Pilih Budget* (pill), Timeline* (dropdown), "How did you hear about us?" (dropdown).
3. Klik "Submit". Umpan balik setelah submit tidak terverifikasi.

### 9.3 Melamar lewat careers
1. Buka https://julianwebereast.example (redirect dari /careers).
2. Klik "View job" pada "Product Manager".
3. Klik "Apply now" — area form menampilkan "Loading form..." (tidak dibuka/diisi).

## 10. RESPONSIF

- Hanya viewport desktop yang teramati (1919×998).
- Layout mobile / tablet BELUM terverifikasi — jangan ditebak.
- Perilaku header saat scroll (fixed/menyusut) tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing — /pricing mengembalikan 404 situs.
- TIDAK ada harga plan/service di mana pun di situs.
- TIDAK ada loader / preloader.
- TIDAK ada cookie banner / consent banner / pop-up newsletter.
- TIDAK ada elemen video di DOM (hanya embed video-host di dalam modal "Video" setelah "Play reel" diklik).
- TIDAK ada counter animasi, carousel otomatis, atau rotasi testimoni.
- TIDAK ada halaman sign-in / log-in.
- TIDAK ada alamat email atau nomor telepon di footer itu sendiri (email hello@julianwebereast.example hanya tampil di CTA akhir).
- TIDAK ada gaji di listing maupun detail pekerjaan careers.

## 12. YANG BELUM PASTI

- Isi dropdown header "Services" dan "Solutions" (tidak terbuka saat diklik/hover).
- Kelanjutan deskripsi 8 service selain Product Design (hanya kalimat pembuka yang tercatat).
- Teks lengkap paragraf masing-masing dari 6 core values di /about (hanya nama nilai + ringkasan yang tercatat).
- Deskripsi lengkap 6 dari 7 artikel blog non-unggulan (hanya judul/tag yang tercatat).
- Halaman work individual / case study (tidak dibuka).
- Artikel blog individual (tidak dibuka).
- Tujuan link "Schedule a free consultation".
- Isi form "Apply now" di careers (hanya "Loading form..." yang terlihat).
- Halaman Terms, Privacy Policy, dan Cookie Policy (tidak dibuka).
- Link media sosial (tidak dibuka).
- Judul, durasi, dan kontrol video video-host showreel (tidak ada durasi yang terlihat).
- Layout mobile/tablet.
- Nilai hex warna adalah perkiraan visual, bukan nilai dari stylesheet.
- Angka "$52,896.64", "$2,958.20", "$262.54", "$142.62", dan "$10k" hanya ada DI DALAM screenshot aplikasi klien di panel Product Design — BUKAN harga Julian Weber East; di build angka-angka ini dilabeli jelas sebagai contoh di dalam screenshot aplikasi klien.
