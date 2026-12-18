# Spesifikasi Replika — SyncHarbor Lab

- URL situs: https://syncharborlab.example
- JENIS SITUS: SaaS / AI CRM (self-driving CRM)
- Tanggal observasi: Kamis 26 Nov 2026, 09:21–09:37 +03 (Asia/Riyadh), browser desktop, observasi live langsung oleh Agot
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch16-2026-11-26.md` (bagian SyncHarbor Lab)
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: SyncHarbor Lab
- URL: https://syncharborlab.example
- Judul tab homepage: "SyncHarbor Lab, self-driving AI CRM for teams and agents"
- Jenis situs: SaaS / AI CRM — self-driving CRM untuk tim dan agen AI.
- Produk utama: OctoRevenue™ — "The post-trained revenue superintelligence".
- Tanggal observasi: Kamis 26 Nov 2026, 09:21–09:37 +03, desktop, observasi live langsung oleh Agot.
- Tidak ada sign-in, pembelian, pengisian/pengiriman form, atau klik tombol cookie/consent selama observasi.

## 2. PETA SITUS

- Situs BANYAK HALAMAN.
- Halaman utama yang ditiru:
  - Homepage — `/` — "SyncHarbor Lab, self-driving AI CRM for teams and agents"
  - Pricing — `/pricing` — judul "Pricing · SyncHarbor Lab"
  - Blog — `/blog` — judul "Blog, SyncHarbor Lab"
  - Careers — `/careers` — judul "Careers, SyncHarbor Lab"
  - Products — `/products` — judul "Products, SyncHarbor Lab"
  - Demo — `/demo` — judul "Request a Demo, SyncHarbor Lab"
  - Artikel — `/article/revenue-superintelligence` — judul "Making Human Judgment Infinitely Scalable — SyncHarbor Lab"
  - 404 — `/about` menghasilkan 404 — judul "Page not found - SyncHarbor Lab AI"
- Hierarki: homepage adalah induk; Pricing, Blog, Careers, Products, Demo, dan artikel dicapai dari tautan/header/footer; halaman 404 dicapai lewat URL `/about` langsung.
- `/contact` TIDAK ada halaman publik — dialihkan ke `https://syncharborlab.example` (judul "Sign In", dengan "Your session has expired. Sign in again."). Kontak lewat "Contact via email" / mailto:hello@syncharborlab.example. Halaman sign-in TIDAK direplikasi sebagai halaman contact.
- Sitemap (`/sitemap.xml`) juga mencantumkan, antara lain: `/`, `/blog`, `/pricing`, `/products`, `/customers`, `/careers`, `/demo`, `/article/revenue-superintelligence`, `/article/where-judgment-lives`, `/article/when-ai-replaces-software`, `/article/why-your-crm-doesnt-know`, `/terms`, `/privacy`, `/subprocessors`, `/dpa`, `/brand`, `/updates`. Halaman-halaman itu TIDAK dibuka saat observasi dan TIDAK dibangun, kecuali yang tercantum di atas.
- Halaman di balik sign-in (termasuk aplikasi dan `/contact`) hanya diketahui tampilannya dari luar — tidak direplikasi isinya.

## 3. PALET WARNA

- Latar utama: putih (perkiraan visual `#FFFFFF`) — dipakai di hampir seluruh halaman.
- Teks utama: hitam / abu sangat gelap (perkiraan visual `#0A0A0A`) — judul, teks isi, label.
- Teks sekunder: abu-abu (perkiraan visual `#6B7280`) — microcopy dan teks pendukung.
- Pil/header gelap: hitam (perkiraan visual `#000000`) — pil header halaman dalam dan tombol "Schedule demo".
- Aksen: gelombang gradien pelangi di hero (perkiraan visual: spektrum merah–jingga–kuning–hijau–biru–ungu, `#FF0000`–`#7C3AED`) — hanya di area hero homepage.
- Garis pemisah: abu-abu muda (perkiraan visual `#E5E7EB`).
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI

- Font display: sans-serif geometris/grotesque, berat medium–bold (teramati) — dipakai untuk H1 hero dan judul section.
- Font isi: sans-serif, berat regular — dipakai untuk paragraf dan teks isi.
- Font mono/label: sans-serif atau mono kecil huruf kapital — dipakai untuk microcopy/label seperti "// OUTCOME LOOP", "ACTION · APPROVAL · OUTCOME", "AGENT WORK", "HUMAN WORK".
- Alignment: hero dan sebagian besar teks rata kiri; beberapa elemen (CTA, statistik) rata tengah — sesuai layout per section.
- Ukuran relatif: H1 hero paling besar; H2 section lebih kecil dari H1; teks isi ukuran standar; microcopy/label paling kecil.
- Berat font yang pasti tidak diukur dari stylesheet — jangan ditebak lebih jauh dari yang teramati.

## 5. LAYOUT UMUM

- Layout container terpusat dengan padding sisi; bukan full-bleed penuh kecuali gelombang gradien hero.
- Header homepage minimal (bukan bar penuh): tombol empat titik di kiri atas; di area hero ada "Schedule demo" (pil hitam), "Login", dan "Contact via email".
- Halaman dalam memakai header pil hitam: "SyncHarbor Lab™", "Login", "Contact", "Schedule demo".
- Jarak antar-section lega; garis pemisah tipis antar blok besar.
- Radius sudut: pil (sangat bulat) untuk tombol dan header halaman dalam; kartu/section bersudut kecil atau tanpa radius yang menonjol — tidak tercatat secara pasti.
- Bayangan: tidak ada bayangan menonjol yang teramati.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (`/`)

1. Header minimal (tombol empat titik; "Schedule demo", "Login", "Contact via email" di hero)
2. Hero — H1 "Self-driving CRM for teams and agents" + gelombang gradien pelangi
3. Manifesto — wilayah "The SyncHarbor Lab manifesto"
4. "IN PRACTICE" — "Measured performance. Built-in security."
5. FAQ — "Frequently asked questions"
6. CTA — "The best judgment should keep compounding"
7. Footer (tanpa kolom)

### 6.2 Pricing (`/pricing`)

1. Header pil hitam
2. H1 "Simple, value-based pricing" + toggle Monthly/Annual
3. Kartu 4 tier (OctoSales, OctoRevenue™, OctoGrowth, Enterprise)
4. "Every plan includes:"
5. FAQ pricing
6. Footer

### 6.3 Blog (`/blog`)

1. Header pil hitam
2. H1 "The SyncHarbor Lab blog"
3. Daftar 4 artikel
4. Footer

### 6.4 Careers (`/careers`)

1. Header pil hitam
2. H1 "Careers at SyncHarbor Lab"
3. Footer

### 6.5 Products (`/products`)

1. Header pil hitam
2. H1 "Our products"
3. Daftar produk (OctoRevenue™, OctoGrowth, OctoSupport, OctoFinance)
4. Footer

### 6.6 Demo (`/demo`)

1. Header pil hitam
2. H1 "Watch agents run your deals live"
3. Form demo + pemilih waktu
4. Footer

### 6.7 Artikel (`/article/revenue-superintelligence`)

1. Header pil hitam
2. H1 "Making Human Judgment Infinitely Scalable"
3. Isi artikel + kontrol audio
4. "Share this article" + "Up next"
5. Footer

### 6.8 404 (`/about`)

1. H1 "404" + "This page is lost in the system."
2. "Back to home" + "View the sitemap"

## 7. PER SECTION

### 7.1 Homepage — Header minimal

- Tombol empat titik di kiri atas (membuka dialog essays "The SyncHarbor Lab Record").
- Di hero: "Schedule demo" (pil hitam, ke `/demo`), "Login", dan "Contact via email" (mailto:hello@syncharborlab.example).
- Tidak ada menu navigasi lengkap, logo besar, atau kolom pencarian di header homepage.

### 7.2 Homepage — Hero

- H1: "Self-driving CRM for teams and agents"
- Subtext: "SyncHarbor Lab finds deals, updates your pipeline and drafts follow-ups." / "Every email, meeting and call, captured and acted on."
- "LEARN MORE" (anchor ke #manifesto).
- Microcopy samping hero: "// OUTCOME LOOP", "ACTION · APPROVAL · OUTCOME", "CAPTURED IN FULL SEQUENCE", "// AGENT · MEMORY", "READ 5 YRS OF EMAIL", "READ 5 YRS OF CALLS", "50 ACCOUNTS · FULL CONTEXT", "0 KNOWLEDGE LOST", "DOESN'T QUIT".
- Gelombang gradien pelangi di hero.
- Angka live-run kanan atas berubah antar load: "6,847,921 actions completed" / "3,212 active agents" di satu load, angka berbeda di load berikutnya. Nilai di replika adalah nilai awal yang teramati; nilai live berubah antar load.

### 7.3 Homepage — Manifesto

- Wilayah "The SyncHarbor Lab manifesto", tidak ada H2 yang terlihat.
- Teks (terpotong di tampilan halaman — kata-kata penuh tidak tercatat): "Throughout history, humanity has learned how to preserve knowledge, accumulate capital, and scale co…" / "Knowledge can be preserved. Judgment rarely survives." / "Our first product, OctoRevenue™ learns how experienced revenue teams recognize opportunities, evaluate…" / "The world's best judgment shouldn't be limited to the people who possess it. That's why SyncHarbor Lab™ exis…"

### 7.4 Homepage — "IN PRACTICE"

- H2: "Measured performance. Built-in security."
- Subtext: "See how the OctoRevenue™ superintelligence performs across revenue teams, with every action secured and auditable."
- Performa: "Agents now handle more than half of revenue work.", "4.4M actions completed", "$700M pipeline managed", "51% work handled by agents".
- Chart "AGENT WORK" / "HUMAN WORK": Jun 2025 "0.8%" sampai Jun 2026 "51%".
- Keamanan: "Your judgment improves your agents. Your data stays yours.", "Zero shared-model training", "Audit log on every action", "Encrypted end to end".
- Badge: "ISO 27001", "SOC 2", "HIPAA", "GDPR", "CCPA".
- Catatan: "$700M pipeline managed" adalah STATISTIK, bukan harga.

### 7.5 Homepage — FAQ

- H2: "Frequently asked questions"
- Subtext: "Quick answers on ownership, deployment, and how the system learns."
- 8 pertanyaan (terlipat; jawaban tidak dibuka — placeholder jujur):
  1. "How can it learn from us without training on our data?"
  2. "What does "an agent on every account" mean?"
  3. "Is it like an AI SDR like 11x?"
  4. "Does this replace our reps?"
  5. "What happens when our best rep leaves?"
  6. "How fast does it deploy and show value?"
  7. "Who owns the model and its data?"
  8. "How is this different from Claude Cowork or Codex?"

### 7.6 Homepage — CTA

- "The best judgment should keep compounding"
- "SyncHarbor Lab turns organizational judgment into intelligence that can be preserved, shared, and improved"
- Tombol: "Schedule demo"

### 7.7 Homepage — Footer

- Tidak ada kolom, tidak ada alamat, email, atau telepon.
- Link: "X (TWITTER)", "LINKEDIN", "© SyncHarbor Lab AI, INC. 2026", "TERMS", "PRIVACY", "SUBPROCESSORS", "DPA", "BRAND", "UPDATES", nav situs "SyncHarbor Lab home", "Login", "Contact", "Schedule demo", plus "Browse the essays".

### 7.8 Dialog "The SyncHarbor Lab Record" (dipicu tombol empat titik)

- Judul dialog: "The SyncHarbor Lab Record"
- Subtext: "The future of work, one issue at a time."
- "ISSUE 01"
- "The post-trained superintelligence"
- "The SyncHarbor Lab Team · Nov 2026"
- "Issue 01 is about building machines that learn your judgment, not just your data."
- Tombol: "Close"
- Dialog ditutup tanpa mengikuti link.

### 7.9 Pricing (`/pricing`)

- Judul: "Pricing · SyncHarbor Lab"
- H1: "Simple, value-based pricing"
- Subtext: "Start simple, expand as you grow.", "Every agent runs on your judgment. You only pay when it saves you time."
- Toggle: "Monthly" / "Annual" (perilaku ganti harga tidak terverifikasi — tidak diklik).
- "Prices in USD. Billed per user, per month." — frasa ini dikutip HANYA di spesifikasi dan laporan beda, bukan di build.
- Tier:
  - "OctoSales" — "$99 / user / month" — "For solo closers"
  - "OctoRevenue™" — "$149 / user / month" — "Most popular"
  - "OctoGrowth" — "$199 / user / month"
  - "Enterprise" — "$249 / user / month"
- Catatan perbandingan: "Every plan includes:" / "SyncHarbor Lab CRM — Full CRM access", "Out-of-the-box agents", "Unlimited companies & contacts".
- FAQ pricing (jawaban tidak dibuka): "Can I switch plans later?", "What happens after the trial?", "Do you offer discounts for nonprofits?", "How does seat-based pricing work with agents?"
- Tidak ada harga di homepage, blog, careers, produk, atau halaman artikel. Tidak ada jumlah €/£ yang terlihat.

### 7.10 Blog (`/blog`)

- Judul: "Blog, SyncHarbor Lab"
- H1: "The SyncHarbor Lab blog"
- Subtext: "Ideas, research, and lessons from building the post-trained superintelligence."
- Empat artikel, tanggal tidak tercatat:
  1. "Making Human Judgment Infinitely Scalable" — "Can we build a machine that learns the judgment of the world's best teams — and keeps it forever?"
  2. "Where Should Judgment Live?"
  3. "When AI Replaces Software"
  4. "Why Your CRM Doesn't Know What Your Best Rep Knows"
- Thumbnail blog/produk adalah gambar gradien statis tanpa tombol play — diganti panel placeholder berlabel di replika.
- Tidak ada harga atau form di blog.

### 7.11 Careers (`/careers`)

- Judul: "Careers, SyncHarbor Lab"
- H1: "Careers at SyncHarbor Lab"
- "We're hiring for five roles."
- "Write to us at hello@syncharborlab.example"
- Tidak ada daftar peran, judul lowongan, atau tombol Apply yang ditampilkan.

### 7.12 Products (`/products`)

- Judul: "Products, SyncHarbor Lab"
- H1: "Our products"
- Subtext: "Start with one. Grow into the system."
- "OctoRevenue™" — "The post-trained revenue superintelligence. Agents that learn your team's judgment, find deals, and run the pipeline while you stay in control.", tombol "See pricing" / "Try it".
- "OctoGrowth" — "Coming soon."
- "OctoSupport" — "Coming soon."
- "OctoFinance" — "Coming soon."
- Tidak ada harga di halaman ini.

### 7.13 Demo (`/demo`)

- Judul: "Request a Demo, SyncHarbor Lab"
- H1: "Watch agents run your deals live"
- Form (tidak diisi/dikirim saat observasi):
  - "Full name" (placeholder "Your name")
  - "Work email" (placeholder "hello@syncharborlab.example")
  - "Phone number" (kode negara "+1")
  - "How many people sell at your company?" — opsi "Just me", "2–3", "4–10", "11–25", "26+"
  - "See open times"
  - "Pick a time"
  - "30 minutes · Google Meet"
  - Zona waktu "Arabian Standard Time (Riyadh)" (terpilih)
  - "Thu, Nov 26"
  - "10:00 PM", "11:00 PM"
  - "No time selected"
  - "Add your details to book a time"
  - Tombol "Book this time"
- Form di replika tidak dikirim — hanya tampilan.

### 7.14 Artikel (`/article/revenue-superintelligence`)

- Judul: "Making Human Judgment Infinitely Scalable — SyncHarbor Lab"
- H1: "Making Human Judgment Infinitely Scalable"
- Byline: "The SyncHarbor Lab Team", "SyncHarbor Lab"
- Kutipan: "Knowledge can be preserved. Judgment rarely survives." dan "The world's best judgment shouldn't be limited to the people who possess it."
- Kontrol audio: "Play or pause the music" — tidak diklik; tidak ada durasi yang ditampilkan. Di replika berupa panel berlabel (tidak diputar, durasi tidak tercatat).
- "Share this article"
- "Up next" — "Where Should Judgment Live?"
- Tidak ada harga atau form.

### 7.15 404 — `/about`

- Judul: "Page not found - SyncHarbor Lab AI"
- H1: "404"
- "This page is lost in the system."
- "It may have moved, or the link may be outdated. Check the address or explore the site from the beginning."
- "Back to home", "View the sitemap"

### 7.16 Redirect `/contact`

- `https://syncharborlab.example` dialihkan ke `https://syncharborlab.example`, judul "Sign In", dengan "Your session has expired. Sign in again."
- Form sign-in yang tampil (tidak diisi): "Email", "Password", "Continue with Google", "Sign in", "Forgot password?", "Create account", "Back to home".
- Halaman sign-in TIDAK direplikasi sebagai halaman contact; tautan "Contact" di replika memakai mailto:hello@syncharborlab.example sebagai "Contact via email".

## 8. KOMPONEN & INTERAKSI

- Header homepage minimal; header halaman dalam berupa pil hitam.
- Tombol empat titik membuka dialog "The SyncHarbor Lab Record"; tombol "Close" menutupnya.
- Toggle Monthly/Annual di Pricing (tidak diklik — perilaku belum terverifikasi).
- Accordion FAQ homepage (8 pertanyaan) dan pricing (4 pertanyaan): terlipat, jawaban tidak dibuka.
- Chart pangsa agen "AGENT WORK" / "HUMAN WORK" (Jun 2025 0.8% → Jun 2026 51%).
- Angka live-run berubah antar load (bukan animasi counter yang terkonfirmasi).
- Form demo lengkap (tidak dikirim); pemilih waktu demo dengan bulan "November 2026".
- Kontrol audio artikel "Play or pause the music" (tidak diklik).
- TIDAK ada loader. TIDAK ada elemen video. TIDAK ada cookie banner, pop-up saat load, atau modal lain selain dialog essays yang dipicu pengguna.
- TIDAK ada marquee, animasi counter, kata berputar, atau scroll-reveal yang terkonfirmasi bergerak.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Gelombang gradien pelangi di hero | Otomatis / load halaman | Gelombang gradien pelangi tampil di hero homepage | chroma-sweep .6s ease-in-out 1.3s forwards + 5s ease-in-out 3.5s infinite (chroma-sweep-repeat, CSS); hero-chroma-char-fade-in .35s ease-out forwards | V |
| 2 | Angka live-run berubah antar load | Otomatis / waktu berjalan | Angka kanan atas berubah antar load: "6,847,921 actions completed" / "3,212 active agents" di satu load, angka berbeda di load berikutnya | tidak tercatat | V |
| 3 | Dialog "The SyncHarbor Lab Record" buka/tutup | Klik tombol empat titik (buka) / "Close" (tutup) | Dialog terbuka menampilkan "ISSUE 01", "The post-trained superintelligence", "The SyncHarbor Lab Team · Nov 2026"; ditutup tanpa mengikuti link | buka .34s cubic-bezier(.23,1,.32,1) both (house-modal-in, CSS); tutup .24s cubic-bezier(.55,.055,.675,.19) both (house-modal-out, CSS) | V |
| 4 | Kalender demo menampilkan bulan "November 2026" | Otomatis / load halaman /demo | Bulan kalender "November 2026" tampil dengan tanggal "Thu, Nov 26" dan slot "10:00 PM", "11:00 PM" | tidak tercatat | V |
| 5 | Toggle Monthly / Annual di Pricing | Klik toggle "Monthly" / "Annual" | Toggle ada di halaman Pricing; tidak diklik saat observasi; apakah harga berubah dan berapa harga tahunannya belum terverifikasi | tidak tercatat | B |
| 6 | Accordion FAQ homepage buka/tutup | Klik pertanyaan FAQ | 8 pertanyaan homepage terlipat dan jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 7 | Accordion FAQ Pricing buka/tutup | Klik pertanyaan FAQ Pricing | 4 pertanyaan Pricing terlipat dan jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 8 | Animasi chart pangsa agen "AGENT WORK" / "HUMAN WORK" | Otomatis / load halaman atau scroll | Chart tampil dengan Jun 2025 "0.8%" sampai Jun 2026 "51%"; apakah chart beranimasi saat load/scroll tidak terkonfirmasi | tidak tercatat | B |
| 9 | Kontrol audio artikel "Play or pause the music" | Klik kontrol audio | Kontrol ada di halaman artikel; tidak diklik saat observasi; apakah audio diputar, dan durasinya, tidak tercatat | tidak tercatat | B |
| 10 | Tombol "See open times" / "Book this time" dan slot kalender demo | Klik tombol / slot waktu | Tombol dan slot "10:00 PM", "11:00 PM" ada di /demo; tidak diklik saat observasi; perilaku pemesanan belum terverifikasi | tidak tercatat | B |
| 11 | Dropdown zona waktu demo | Klik dropdown zona waktu | Zona waktu "Arabian Standard Time (Riyadh)" terpilih; dropdown tidak dibuka; opsi zona waktu lain belum terverifikasi | tidak tercatat | B |
| 12 | Selector jumlah penjual demo | Klik opsi "Just me" / "2–3" / "4–10" / "11–25" / "26+" | Opsi ada di form /demo; tidak dipilih saat observasi; perilaku pemilihannya belum terverifikasi | tidak tercatat | B |
| 13 | Tombol "Try it" (OctoRevenue™) | Klik tombol "Try it" | Tombol ada di halaman Products; tidak diklik saat observasi; tujuannya belum terverifikasi | tidak tercatat | B |
| 14 | Anchor "LEARN MORE" ke #manifesto | Klik "LEARN MORE" | Anchor ada di hero; tidak diklik saat observasi; apakah halaman menggulir ke manifesto belum terverifikasi | tidak tercatat | B |
| 15 | Interval perubahan angka live-run | Otomatis / waktu berjalan | Angka berubah antar load, tetapi interval perubahan dan durasi transisinya tidak diukur saat observasi | tidak tercatat | B |
| 16 | Animasi scroll-reveal / hover (timing) | Scroll, saat masuk viewport; hover | Timing kemunculan elemen saat scroll dan efek hover: tidak diukur atau dikonfirmasi selama observasi | reveal inline 0.32s / 0.76s cubic-bezier(0.22,1,.36,1) (HTML inline); reveal-on-load .9s cubic-bezier(.22,1,.36,1) (CSS) | B |
| 17 | Loader / preloader | — | Tidak ada loader di load homepage (2x) maupun saat navigasi ke /pricing, /blog, /careers, /products, /article/revenue-superintelligence, dan /demo | tidak tercatat | X |
| 18 | Elemen video / autoplay / tombol play | — | Tidak ada elemen <video>, autoplay, tombol play, atau durasi video di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 19 | Cookie banner / pop-up / modal saat load | — | Tidak ada cookie banner, pop-up saat load, atau modal yang muncul di halaman mana pun yang dikunjungi; satu-satunya dialog dipicu pengguna (tombol empat titik) | tidak tercatat | X |
| 20 | Marquee / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 21 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 22 | Counter berhitung (animasi hitung naik) | — | Tidak ada animasi counter berhitung yang terkonfirmasi bergerak; angka live-run hanya berubah antar load | tidak tercatat | X |
| 23 | Scroll-reveal terkonfirmasi | — | Tidak ada scroll-reveal yang terkonfirmasi bergerak di screenshot | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 19 gerakan/elemen.

## 9. ALUR

- Navigasi: homepage → tombol empat titik membuka dialog essays → "Close" menutupnya.
- Homepage → "Schedule demo" → `/demo` (href diperiksa sebagai /demo saja).
- Homepage → "LEARN MORE" → anchor #manifesto (tidak diklik).
- Pricing: toggle "Monthly" / "Annual" → harga (perilaku tidak terverifikasi); tier OctoRevenue™ "Most popular".
- Products: "See pricing" → `/pricing`; "Try it" → tujuan tidak terverifikasi.
- Demo: isi "Full name" → "Work email" → "Phone number" → pilih jumlah penjual → "See open times" → "Pick a time" (zona waktu, tanggal "Thu, Nov 26", slot "10:00 PM"/"11:00 PM") → "Book this time". Form tidak dikirim saat observasi; di replika form juga tidak dikirim.
- Blog: klik judul artikel → halaman artikel (hanya artikel pertama yang dibuka).
- Artikel: kontrol audio "Play or pause the music" (tidak diklik); "Up next" → "Where Should Judgment Live?".
- `/about` → halaman 404; `/contact` → redirect ke sign-in (tidak direplikasi sebagai contact).

## 10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout mobile dan tablet TIDAK dicek — belum terverifikasi, jangan ditebak.
- Perilaku header saat scroll: tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader di halaman mana pun.
- TIDAK ada elemen video, autoplay, tombol play, atau durasi video di halaman mana pun.
- TIDAK ada cookie banner, pop-up saat load, atau modal lain selain dialog essays yang dipicu pengguna — JANGAN buat banner cookie di build.
- TIDAK ada form di homepage, pricing, blog, careers, produk, atau artikel — satu-satunya form ada di `/demo`.
- TIDAK ada halaman contact publik — `/contact` redirect ke sign-in; JANGAN replika halaman sign-in sebagai contact.
- TIDAK ada daftar peran di Careers — hanya "We're hiring for five roles." + "Write to us at hello@syncharborlab.example".
- TIDAK ada harga di homepage, blog, careers, produk, atau artikel; TIDAK ada harga €/£ — harga hanya dalam $; JANGAN tulis "USD" di build.
- TIDAK ada halaman 404 untuk URL lain selain `/about` yang teramati.
- TIDAK ada marquee, animasi counter, kata berputar, atau scroll-reveal yang terkonfirmasi bergerak.
- TIDAK ada alamat jalan atau nomor telepon yang ditampilkan di halaman mana pun.
- TIDAK ada preview gambar yang digenerate untuk replika ini (lihat laporan beda).

## 12. YANG BELUM PASTI

1. Semua durasi animasi (gelombang hero, dialog, toggle, chart, angka live-run) — tidak tercatat.
2. Layout mobile/tablet — hanya desktop yang dicek.
3. Apa pun di balik sign-in, termasuk `/contact` dan aplikasi.
4. Jawaban 8 pertanyaan FAQ homepage dan 4 pertanyaan FAQ Pricing (tidak dibuka).
5. Harga tahunan (Annual) di Pricing — toggle tidak diklik.
6. Deskripsi tiga artikel blog selain artikel pertama, dan tanggal keempat artikel (tidak tercatat).
7. Teks penuh paragraf manifesto (terpotong di tampilan halaman).
8. Halaman/link yang tidak dibuka: Terms, Privacy, Subprocessors, DPA, Brand, Updates, Customers, tiga artikel blog lainnya, X/LinkedIn — JANGAN bangun halaman-halaman itu.
9. Kontrol yang tidak diklik: "Login", "Schedule demo" (href diperiksa sebagai /demo saja), pertanyaan FAQ, "See open times" / "Book this time" / slot kalender, tombol audio artikel, "Try it".
10. Nilai live-run di load lain (angka berubah antar load — nilai di replika adalah snapshot satu load).
11. Detail visual gelombang gradien pelangi (bentuk dan kecepatan geraknya tidak diukur).
