# Spesifikasi Replika — RelayFlow Craft (#130)

- **Nama situs:** RelayFlow Craft
- **URL:** https://relayflowcraft.example
- **Jenis situs:** Company profile / landing page SaaS (platform AI continual learning) + blog (Field Notes) + halaman kontak (Get In Touch)
- **Tanggal observasi:** Kamis, 26 November 2026, 09:23–09:29 UTC (observasi visual live, desktop)
- **Sumber:** `~/workspace/replika-website-270/inspeksi-visual-batch26-2026-11-26.md` (section RelayFlow Craft) — satu-satunya sumber kebenaran visual
- **Catatan:** hex adalah perkiraan visual, bukan nilai dari stylesheet. Teks disalin verbatim dari observasi; bagian yang terpotong oleh ekstraksi teks browser ditandai "…" dan dicatat sebagai belum pasti.

## 1. IDENTITAS

- Nama situs: RelayFlow Craft
- URL: https://relayflowcraft.example
- Jenis situs: Company profile / landing page SaaS (platform continual learning / post-training AI) dengan halaman Field Notes (blog) dan Get In Touch (kontak + form)
- Tanggal observasi: 26 November 2026, 09:23–09:29 UTC
- Judul homepage: "RelayFlow Craft | RelayFlow Craft"
- Tagline produk: "Own your own value function" — melatih, mengevaluasi, dan men-deploy perbaikan model pada weight sendiri, dari sinyal produksi, dengan "Continual Grading" dan "Group Size 1" (keduanya berlabel "Research preview")

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang direplikasi:

| Halaman | URL | Status observasi | File replika |
|---|---|---|---|
| Homepage | https://relayflowcraft.example | Live | `index.html` |
| Field Notes | https://relayflowcraft.example | Live | `field-notes.html` |
| Get In Touch | https://relayflowcraft.example | Live | `get-in-touch.html` |
| 404 situs | https://relayflowcraft.example /about, /blog, /contact | Semuanya 404 situs (teks sama) | `not-found.html` |
| Careers | https://relayflowcraft.example (redirect dari /careers) | Live di domain Ashby terpisah | `careers.html` (representasi; catat domain Ashby) |
| Docs | https://relayflowcraft.example | Tidak dibuka — jangan dikarang isinya | Tidak direplikasi (hanya link) |

- /pricing, /about, /blog, /contact SEMUANYA menampilkan 404 situs yang sama ("404", H1 "Page not found", "The page you're looking for doesn't exist.", tombol "Back to home"). URL tidak berubah (tidak ada redirect).
- Tidak ada halaman About mandiri di navigasi; padanan terdekat adalah section "The Team" di homepage.
- Tidak ada halaman Blog mandiri; pengganti yang setara adalah /field-notes.
- Tidak ada halaman Contact mandiri; pengganti yang setara adalah /get-in-touch.
- /careers redirect ke domain Ashby (relayflowcraft.example) — bukan di relayflowcraft.example.
- Halaman di balik login ("Log in", "Sign up", "Book a demo") tidak diklik/diverifikasi.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):

- Latar utama: putih / off-white bersih
- Hero: langit pastel lembut — biru muda pucat, krem/putih awan, aksen garis RelayFlow Craft emas
- Teks utama: hitam / abu-abu sangat gelap
- Teks sekunder: abu-abu sedang
- Tombol gelap ("Sign up"): hitam / arang gelap, teks putih
- Tombol terang ("See how it works"): putih/terang dengan border
- Footer: gelap (hitam/arang), teks terang
- Aksen emas: garis RelayFlow Craft di art hero
- Badge "SOC 2 Certified": chip/badge terang di section Security
- Wordmark raksasa "RelayFlow Craft" di footer di atas awan (latar gelap)

## 4. TIPOGRAFI

- Font display: sans-serif geometris/modern, H1 besar "Own your own value function"
- Font isi: sans-serif bersih, ukuran reguler
- H2 section: besar, rata kiri (teramati)
- Eyebrow/label kecil: huruf kapital semua ("RelayFlow Craft", "Get In Touch")
- Berat font: medium–bold untuk heading, regular untuk isi (berat persis tidak tercatat — jangan menebak extra-bold)
- Alignment: hero rata kiri (teramati); teks section rata kiri

## 5. LAYOUT UMUM

- Container tengah dengan padding sisi; section berurutan dari atas ke bawah
- Header satu baris: logo kiri, nav tengah, tombol kanan ("Log in", "Book a demo")
- Nav dot kanan (scroll-spy): Platform, Vision, Customers, Security, Team, Field Notes — menyorot sesuai scroll
- Footer gelap dengan kolom Navigation / Socials / Legal, "RelayFlow Craft © 2026", gambar "AICPA SOC 2 compliant", wordmark raksasa "RelayFlow Craft" di atas awan
- Radius sudut: kartu dan tombol membulat lembut (perkiraan visual)
- Tidak ada loader; tidak ada cookie banner

## 6. URUTAN SECTION PER HALAMAN

### Homepage (`index.html`)

1. Header (logo "RelayFlow Craft", nav "Platform", "Field Notes", "Docs ↗", "Careers ↗"; tombol "Log in", "Book a demo")
2. Hero (eyebrow, H1, subtext, tombol "Sign up" / "See how it works", art langit pastel/awan + pena fountain + garis RelayFlow Craft emas)
3. "Where leading AI keeps learning" — marquee logo: Mercor, Harvey, Rogo, NVIDIA (link buka tab baru)
4. (a) "The Platform" — H2 "The easiest way to train your models" + tombol "Watch it in action" + 4 tombol langkah + mockup UI produk
5. (b) "The Vision" — H2 "Building intelligence that never stops learning" + 3 kartu
6. (c) "Customers" — H2 "Already learning from real use" + quote Jensen Huang + panel video berlabel + 3 testimoni
7. (d) "Security" — H2 "Your data, trained and deployed on your terms" + badge "SOC 2 Certified" + 3 H3
8. (e) "The Team" — H2 "Built by lifelong learners" + "Built by researchers from" + "$60M Series A + Seed" + H3 "Backed by the people pushing frontier intelligence forward"
9. (f) "Field Notes" — H2 "Research, writing and thinking from the team" + tombol "View all" + carousel 14 artikel
10. Footer (gelap)

### Field Notes (`field-notes.html`)

1. Header (sama)
2. H1 "Field Notes" + intro
3. Artikel unggulan "Continual Grading"
4. Section "What's on the bookshelf" + filter "Format", "Author", "Sort: Latest" + 14 artikel
5. Form newsletter "Field Notes Straight Into Your Inbox"
6. Footer (gelap)

### Get In Touch (`get-in-touch.html`)

1. Header (sama)
2. Eyebrow "Get In Touch", H1 "Drop Us A Message", intro
3. Form kontak (5 field + tombol "Submit" + catatan Privacy Policy)
4. Detail kontak: Sales hello@relayflowcraft.example, Press hello@relayflowcraft.example, Careers "See open roles ↗"
5. "Already in Motion" — logo Clay, Mercor, Harvey, Decagon, Rogo
6. Form newsletter "Field Notes Straight Into Your Inbox"
7. Footer (gelap)

### 404 situs (`not-found.html`)

1. Header (sama)
2. "404", H1 "Page not found", "The page you're looking for doesn't exist.", tombol "Back to home"
3. Form newsletter "Field Notes Straight Into Your Inbox"
4. Footer (gelap)

### Careers (`careers.html`)

1. Representasi halaman relayflowcraft.example (judul "RelayFlow Craft Jobs")
2. "Open Positions (10)", filter Full time (8) / Intern (2), semua San Francisco, On-site
3. Daftar 10 role (lihat §7)
4. Catatan jujur: aslinya domain Ashby terpisah, bukan relayflowcraft.example

## 7. PER SECTION

### 7.1 Homepage — Header

- Logo/link home: "RelayFlow Craft"
- Nav: "Platform", "Field Notes", "Docs ↗", "Careers ↗"
- Tombol: "Log in" dan "Book a demo"
- Nav dot kanan (scroll-spy): Platform, Vision, Customers, Security, Team, Field Notes

### 7.2 Homepage — Hero

- Eyebrow: "RelayFlow Craft"
- H1: "Own your own value function"
- Subtext: "You know what good looks like. Now you can craft your models around your taste on one platform—and watch them learn from every customer interaction."
- Tombol: "Sign up" (gelap) dan "See how it works" (terang)
- Art hero: langit pastel/awan dengan pena fountain menggambar garis RelayFlow Craft emas. Ilustrasi asli diganti panel/ilustrasi CSS berlabel di replika (aset berhak cipta tidak disalin).

### 7.3 Homepage — "Where leading AI keeps learning"

- Label: "Where leading AI keeps learning"
- Logo: Mercor, Harvey, Rogo, NVIDIA (link buka tab baru)
- MARQUEE INI BENAR-BENAR BERGULIR — urutan/posisi logo berubah antar screenshot ~10 detik (Harvey / Rogo / NVIDIA / Mercor bergeser ke kiri dan melingkar); kecepatan/durasi TIDAK tercatat. Replika WAJIB menggerakkannya (CSS animation, durasi stand-in dengan catatan jujur di §8A).

### 7.4 Homepage — (a) "The Platform"

- H2: "The easiest way to train your models"
- Tombol: "Watch it in action" (TIDAK diklik — apakah membuka video tidak terverifikasi; replika pakai panel berlabel)
- Tombol langkah:
  - "Bring your own agents" — "RelayFlow Craft works with any agent harness and takes just two code changes to get started."
  - "Train like a lab" — deskripsi tidak tercatat
  - "Compare against the frontier" — deskripsi tidak tercatat
  - "Deploy on demand" — "When you're ready to launch, push updates live with just a click."
- Mockup UI produk (teks): "Production Runs", "Training Harvey-1", "1.4k trajectories", "Grader", "Signal", "Model Accuracy 93.0% +18.6%", "Feedback" (4s / 8s), "5× More accurate", "11min avg. feedback time", contoh "Escalate billing disputes over $500"

### 7.5 Homepage — (b) "The Vision"

- H2: "Building intelligence that never stops learning"
- Tiga kartu:
  - "One unified training platform" (label "YOUR WEIGHTS" / "PRODUCT")
  - "Continual Grading" ("Research preview" — "Define what good looks like for a subset of traces.")
  - "Group Size 1" ("Research preview" — "Enable your models to train on every production interaction with Group Size 1 instead of freezing at…" — terpotong di ekstraksi)

### 7.6 Homepage — (c) "Customers"

- H2: "Already learning from real use"
- Quote Jensen Huang: "“Here's RelayFlow Craft and Harvey using Nemotron, post-trained it and created their own frontier-level c[ustom model]”" (terpotong di ekstraksi — tulis seperti tercatat + catatan)
- Atribusi: "Jensen Huang, Founder and CEO of NVIDIA, at GTC on RelayFlow Craft and Harvey post-training Nemotron into…" (terpotong di ekstraksi)
- Tombol: "Watch now" dan "View on X" (tidak diklik)
- Elemen video di homepage berlabel "Jensen Huang, NVIDIA" dengan tombol play tengah — frame TIDAK berubah antar observasi, autoplay TIDAK terkonfirmasi, durasi TIDAK terlihat, play TIDAK diklik; replika pakai PANEL BERLABEL, BUKAN elemen video.
- Testimoni ("Testimonial 1 of 3", tombol "Show Clay's / Decagon's / Harvey's testimonial"):
  - Clay — Kareem Amin, CEO — "“We're testing a model that's getting smarter over time from our users…"
  - Decagon — Cyrus Asgari, Research Engineer — "“Our collaboration is focused on how to measure and improve steerability…"
  - Harvey — Gabe Pereyra, President & Co-Founder — "“With RelayFlow Craft, we're building toward agents that can carry the evolving domain expertise behind i[t]…"
  - Semua quote terpotong di ekstraksi — jangan karang lanjutannya.
- Carousel testimoni tetap di "Testimonial 1 of 3" selama beberapa menit — TIDAK ada auto-advance.

### 7.7 Homepage — (d) "Security"

- H2: "Your data, trained and deployed on your terms"
- Badge: "SOC 2 Certified"
- H3 "Decide which data trains" — "Our high data governance standards mean you define the boundaries of what your systems learn from."
- H3 "Ship with certainty" — "Every model update runs through your eval suite and approval workflow before it touches production."
- H3 "Maintain full visibility" — "Audit every training run and improvement."

### 7.8 Homepage — (e) "The Team"

- H2: "Built by lifelong learners"
- Subtext: "We're researchers who brought continual learning to robotics, 3D foundation models, and SWE‑1."
- "Built by researchers from": Apple, Google DeepMind, Scale AI, MosaicML, OpenAI, Meta
- "$60M Series A + Seed"
- H3: "Backed by the people pushing frontier intelligence forward"
- Backers: Sequoia, Conviction, NVIDIA, Notion, Hugging Face, Dropbox, Braintrust, Modal
- Nama: "Fei-Fei Li", "Jeff Dean"

### 7.9 Homepage — (f) "Field Notes"

- H2: "Research, writing and thinking from the team"
- Tombol: "View all"
- Carousel "Previous field notes" / "Next field notes" dengan 14 artikel (28 Mei–2 Nov 2026), terbaru "Continual Grading" (Neil Kale, November 2, 2026)
- Carousel TIDAK menunjukkan gerakan otomatis.

### 7.10 Homepage — Footer (gelap)

- Navigation: Field Notes, Contact, Docs, Careers
- Socials: LinkedIn, X
- Legal: Privacy Policy, Terms of Use
- "RelayFlow Craft © 2026"
- Gambar: "AICPA SOC 2 compliant"
- Wordmark raksasa "RelayFlow Craft" di atas awan
- Tidak ada email/telepon di footer. TIDAK ada form newsletter di footer homepage.

### 7.11 Field Notes (/field-notes)

- Judul halaman: "Field Notes — RelayFlow Craft"
- H1: "Field Notes"
- Intro: "Dispatches from the work of building continual learning. Research, customer stories, and other artifacts."
- Artikel unggulan: "Continual Grading" ("Field Report", "Latest", Neil Kale, November 2, 2026: "A few hours of expert examples teach a metagrader how the expert grades…")
- Section: "What's on the bookshelf" dengan filter "Format", "Author", "Sort: Latest" dan 14 artikel, termasuk:
  - "Own Your Value Function: Introducing the RelayFlow Craft Platform" (The RelayFlow Craft Team, November 2, 2026)
  - "You Only Rollout Once" (Nikhil V. and Dian Ang Yap, November 2, 2026)
  - "Adam Smith Would Bet On Specialist AI" (Lucy Calcott, October 30, 2026)
- 11 artikel lainnya dari 14 total tidak tercatat judulnya — jangan dikarang; replika mencantumkan 3 artikel terverifikasi + catatan jujur bahwa daftar lengkap 14 artikel tidak seluruhnya tercatat.
- Form newsletter: lihat §7.14.

### 7.12 Get In Touch (/get-in-touch)

- Judul halaman: "Get In Touch — RelayFlow Craft"
- Eyebrow: "Get In Touch"
- H1: "Drop Us A Message"
- Intro: "Whether you're working with models in production, or just trying to figure out if continual learning is right for you — we'd love to hear from you."
- Form (TIDAK diisi/dikirim saat observasi):
  - "I'm interested in" (wajib, placeholder "Using RelayFlow Craft in my company")
  - "Full Name" (wajib, placeholder "Jane Doe")
  - "Email" (wajib, placeholder "hello@relayflowcraft.example")
  - "Company" (wajib, placeholder "RelayFlow Craft")
  - "Leave us a message" (placeholder "What model are you running today? What are the bottlenecks?")
  - Tombol "Submit"
  - Catatan: "By submitting, you agree to our Privacy Policy."
- Detail kontak: Sales — hello@relayflowcraft.example; Press — hello@relayflowcraft.example; Careers — "See open roles ↗"
- Di bawah form: "Already in Motion" dengan logo Clay, Mercor, Harvey, Decagon, Rogo
- Form newsletter: lihat §7.14.

### 7.13 Halaman 404 situs (untuk /pricing, /about, /blog, /contact)

- "404"
- H1: "Page not found"
- "The page you're looking for doesn't exist."
- Tombol: "Back to home"
- TIDAK ada harga produk di mana pun; replika 1:1 harus mereproduksi 404, bukan mengarang plan/harga.
- Form newsletter: lihat §7.14.

### 7.14 Form newsletter (ada di halaman 404, Field Notes, dan Get In Touch — TIDAK ada di homepage)

- Heading: "Field Notes Straight Into Your Inbox"
- Teks: "Stay in touch with the team's latest research and writing."
- Field: "Email address" (wajib)
- Tombol: "Subscribe"

### 7.15 Careers (redirect ke relayflowcraft.example)

- Judul: "RelayFlow Craft Jobs"
- "Open Positions (10)", semuanya San Francisco, On-site
- Full time 8, Intern 2
- TANPA gaji
- Role:
  - "Member of Business Staff"
  - "Founding Recruiter" (Member of Ops Staff)
  - "Founding Designer" (Member of Technical Staff)
  - "Member of Technical Staff - Design Eng"
  - "Member of Technical Staff - Generalist"
  - "Member of Technical Staff - Intern"
  - "Member of Technical Staff - ML Infra"
  - "Member of Technical Staff - Research"
  - "Member of Technical Staff - Research Intern"
  - "Product Engineer"
- Catatan: aslinya domain Ashby terpisah (relayflowcraft.example), bukan relayflowcraft.example — replika `careers.html` adalah representasi dan mencatat hal ini dengan jujur.

### 7.16 Angka uang (satu-satunya yang teramati)

- "$500" — contoh di dalam UI produk ("Escalate billing disputes over $500")
- "$60M Series A + Seed" — pendanaan, section Team
- TIDAK ada harga produk, plan, billing, atau gaji di mana pun yang teramati.

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee logo "Where leading AI keeps learning" (Mercor, Harvey, Rogo, NVIDIA) bergulir ke kiri dan melingkar | Otomatis | Urutan/posisi logo berubah antar screenshot ~10 detik; logo bergeser ke kiri dan melingkar | 44s linear infinite (marquee, --marquee-duration:44s inline HTML) | V |
| 2 | Nav dot kanan (scroll-spy) menyorot section aktif (Platform / Vision / Customers / Security / Team / Field Notes) | Scroll | Dot menyorot sesuai posisi scroll | tidak tercatat | V |
| 3 | Section terungkap saat scroll | Scroll | Section muncul saat masuk viewport saat halaman di-scroll | 1200ms ease-out-expo (reveal, delay 100ms per index, inline HTML) | V |
| 4 | Carousel testimoni — pergantian manual ("Show Clay's / Decagon's / Harvey's testimonial") | Klik | tidak tercatat — kontrol tidak diklik; apakah panel testimoni berganti tidak terverifikasi | tidak tercatat | B |
| 5 | Carousel Field Notes — "Previous field notes" / "Next field notes" | Klik | tidak tercatat — kontrol tidak diklik | tidak tercatat | B |
| 6 | Video Jensen Huang — autoplay | Load halaman | tidak tercatat — autoplay tidak terkonfirmasi; frame tidak berubah antar observasi | tidak tercatat | B |
| 7 | Video Jensen Huang — play saat tombol play / "Watch now" diklik | Klik | tidak tercatat — play tidak diklik | tidak tercatat | B |
| 8 | Tombol langkah Platform ("Bring your own agents" / "Train like a lab" / "Compare against the frontier" / "Deploy on demand") — ganti konten | Klik | tidak tercatat — tombol tidak diklik | tidak tercatat | B |
| 9 | "Watch it in action" / "See how it works" — membuka video | Klik | tidak tercatat — tombol tidak diklik; apakah membuka video tidak terverifikasi | tidak tercatat | B |
| 10 | Hover state (tombol, nav, kartu) | Hover | tidak tercatat — hover tidak diuji | 300ms cubic-bezier(.65,0,.35,1) (transition-tone, CSS) | B |
| 11 | Form Get In Touch — submit | Klik "Submit" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 12 | Form newsletter — submit ("Subscribe") | Klik "Subscribe" | tidak tercatat — form tidak diisi/dikirim | tidak tercatat | B |
| 13 | Carousel testimoni — auto-advance | Otomatis | Tidak ada di situs — tetap di "Testimonial 1 of 3" selama beberapa menit; tidak ada auto-advance yang terlihat | tidak tercatat | X |
| 14 | Carousel Field Notes — gerakan otomatis | Otomatis | Tidak ada di situs — tidak menunjukkan gerakan otomatis | tidak tercatat | X |
| 15 | Ilustrasi hero (pena fountain / awan) — animasi | Otomatis | Tidak ada di situs — ilustrasi tidak berubah antar screenshot | tidak tercatat | X |
| 16 | Counter animasi statistik ("93.0%", "5×", "11min") | Scroll | Tidak ada di situs — statistik adalah teks statis | tidak tercatat | X |
| 17 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati | tidak tercatat | X |
| 18 | Cookie banner | Load halaman | Tidak ada di situs — tidak ada cookie banner yang muncul di halaman mana pun yang teramati | tidak tercatat | X |

Terdokumentasi: 3 gerakan. Belum teramati: 15 gerakan/elemen.

Catatan §8A: Baris 1 (marquee) adalah satu-satunya marquee yang gerakannya terverifikasi di batch ini. Replika menggerakkannya dengan CSS animation; durasi aslinya kini terukur dari inspeksi terminal 27 Nov 2026: 44 detik linear infinite (`--marquee-duration:44s` inline di HTML) — sel Durasi/Easing baris 1 sudah diisi nilai ini. Build masih memakai stand-in 30 detik karena build tidak di-rebuild dalam redo ini; ini dicatat jujur di laporan beda.

## §9 — ALUR

- Get In Touch: pilih "I'm interested in" → isi Full Name → Email → Company → "Leave us a message" → "Submit" (form tidak diisi/dikirim saat observasi; perilaku setelah submit tidak terverifikasi)
- Newsletter: isi "Email address" → "Subscribe" (tidak diisi/dikirim; perilaku setelah submit tidak terverifikasi)
- Careers: /careers redirect ke relayflowcraft.example → daftar 10 role (halaman detail role tidak dibuka)
- Tidak ada keranjang/checkout (bukan toko online); tidak ada sign-in yang dicoba
- "Log in", "Sign up", "Book a demo", "See how it works", "Watch it in action", "Watch now", "View on X" — tujuan tidak diklik/diverifikasi

## §10 — RESPONSIF

- Hanya desktop yang teramati (screenshot 1919×998)
- Layout mobile/tablet tidak terverifikasi — tidak ditebak
- Perilaku header saat scroll tidak tercatat secara terpisah

## §11 — YANG TIDAK ADA

- Tidak ada halaman pricing (/pricing = 404 situs)
- Tidak ada halaman /about (/about = 404 situs)
- Tidak ada halaman Blog (/blog = 404 situs)
- Tidak ada halaman Contact mandiri (/contact = 404 situs)
- Tidak ada harga produk, plan, toggle billing, free plan/trial di mana pun
- Tidak ada loader/preloader
- Tidak ada cookie banner, pop-up, atau modal yang muncul
- Tidak ada form newsletter di footer homepage (hanya di halaman 404, Field Notes, Get In Touch)
- Tidak ada email/telepon di footer homepage
- Tidak ada carousel yang maju otomatis, counter animasi, atau animasi ilustrasi hero
- Tidak ada gaji di daftar pekerjaan Ashby
- Tidak ada elemen video lain selain video Jensen Huang di section Customers (yang direplikasi sebagai panel berlabel, bukan elemen video)

## §12 — YANG BELUM PASTI

- Quote Jensen Huang dan ketiga testimoni terpotong di ekstraksi teks browser ("…" menandai pemotongan alat, bukan teks situs) — lanjutannya tidak dikarang
- Kartu "Group Size 1" terpotong ("instead of freezing at…") — lanjutannya tidak tercatat
- Deskripsi tombol langkah "Train like a lab" dan "Compare against the frontier" tidak tercatat
- 11 dari 14 artikel Field Notes tidak tercatat judulnya (hanya 3 yang terverifikasi + artikel unggulan)
- Tujuan "Log in", "Sign up", "Book a demo", "See how it works", "Watch it in action", "Watch now", "View on X" (tidak diklik)
- Isi Docs (relayflowcraft.example) — tidak dibuka
- Halaman Privacy Policy, Terms of Use, LinkedIn/X, halaman pekerjaan individual (dan gaji apa pun di dalamnya), artikel Field Notes individual
- Kontrol carousel testimoni / Field Notes, interaksi diagram Vision (grup "PRODUCT" / "YOUR WEIGHTS"), pengiriman form newsletter atau kontak, hover state
- Durasi marquee logo (hanya interval ~10 detik antar screenshot yang tercatat)
- Durasi video Jensen Huang, kontrol, dan suara (play tidak diklik)
- Perilaku cookie pada kunjungan berulang; harga apa pun di balik sign-up atau demo
