# SPESIFIKASI REPLIKA — Stackline Lab (stacklinelab.example)
# URL: https://stacklinelab.example
# JENIS SITUS: SaaS / landing page (email API untuk developer — transactional dan marketing email)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site, 09:57 UTC). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (Emblematic, Fudge, Open Design, Nov 2026), BUKAN dari Stackline Lab dan BUKAN dari observasi visual.
# Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/06-resend/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md bagian 5 (Fase 0).
# PENTING: entri galeri Godly mengkurasi Stackline Lab, tapi live site sudah berubah sejak entri itu;
# spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026). Perbedaan Tole-vs-Fase 0 dicatat
# di section 12; build mengikuti FASE 0 (observasi browser live, paling baru).

---

## 1. IDENTITAS
- Nama situs: Stackline Lab
- URL: https://stacklinelab.example
- JENIS SITUS: SaaS / landing page — email API untuk developer; platform transactional dan marketing email; dibangun dengan Next.js, di-host di Vercel; pustaka komponen open-source react-email.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, 09:57 UTC); Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan homepage di browser plus dua halaman anak (/pricing, /about).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://stacklinelab.example
- Nav atas (terverifikasi di Fase 0, browser): Features, Resources, Docs, Pricing, Changelog, Enterprise; kanan: "Sign In" dan "Get Started".
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav lengkap) — label nav di atas berasal dari Fase 0. Tole hanya mencatat tautan "Explore Enterprise" dan "Send with Next.js" yang terlihat di fetched text.
  - Dropdown di nav (apakah ada, isinya apa): TIDAK tercatat di kedua sumber — lihat section 12.
- Footer (terverifikasi di Fase 0, lima kolom dengan heading):
  - Features: Transactional Email, Broadcasts, Audiences, Templates, Domains, Webhooks, API Keys, Multi-Region
  - Resources: Documentation, SDKs, Status, Changelog, Roadmap, Blog, Guides, Customers
  - Company: About, Pricing, Careers, Contact, Brand, Legal
  - Help: Support, SLA, DPA, Terms, Privacy, Security, Cookies
  - Community: GitHub, X, Discord, LinkedIn, YouTube
  - Alamat di footer (verbatim): 2261 Market Street #5039, San Francisco, CA 94114
  - Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — lihat section 12.
  - URL tiap tautan footer TIDAK tercatat (hanya labelnya) — lihat section 12.
- Halaman login/paywall: "Sign In" dan "Get Started" di header mengarah ke area yang di-gate — tidak dimasuki, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /about. Pada pass ini yang dibangun: homepage + /pricing + /about.
- Sifat konten: sebagian besar konten marketing STATIS, dengan elemen interaktif di homepage: widget "Send a test email" dan contoh kode bertab (13 tab: Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP; klik mengganti contoh kode secara instan, terverifikasi live 23 Nov 2026). Video: halaman berisi 4 elemen video, semuanya "Unable to play media." [disabled] pada observasi live 23 Nov 2026 (dan Fase 0) — tidak main; isi videonya TIDAK teramati. Tidak ada audio, peta, atau 3D terlihat. Bahasa: Inggris saja seperti ditampilkan; tidak ada pemilih bahasa terlihat. Tema: gelap; tidak ada toggle gelap/terang terlihat.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: hitam murni — dilaporkan pihak ketiga sebagai #000000 (third-party reported).
- Teks utama: near-white — dilaporkan #f0f0f0 / #fcfdff (third-party reported).
- Teks muted/sekunder: warm-grey — dilaporkan #a1a4a5 (third-party reported).
- Surface: dark grey — dilaporkan #18191c (third-party reported); elevated surface #212629 (third-party reported).
- Border hairline dengan tint biru es: dilaporkan rgba(214, 235, 253, 0.19) / #d6ebfd30 (third-party reported).
- Aksen: satu mint-green untuk aksi dan status — dilaporkan #22ff99 (juga dilaporkan sebagai #11ff99) (third-party reported).
- Glow atmosferik low-opacity di atas section terpilih: orange #ff801f / #ff5900, biru #3b9eff, kuning #ffc53d, merah #ff2047 (third-party reported).
- Email mockup: kartu putih kompak di atas canvas hitam.
- Tidak ada warna lain; tidak ada gradien penuh di seluruh band — kedalaman hanya dari border putih translusen dan glow lembut. Tidak ada section terang di homepage.

## 4. TIPOGRAFI
- Display headline hero: serif (dilaporkan pihak ketiga: Domaine Display, Klim serif — third-party reported), ukuran sangat besar (dilaporkan ~76–96px, weight 400, line-height ~1.0, negative tracking — third-party reported).
- Section heading dan marketing prose: sans geometris (dilaporkan pihak ketiga: ABC Favorit, Dinamo — third-party reported).
- Body dan UI text: Inter (dilaporkan pihak ketiga — third-party reported), body ~16–18px, line-height 1.5.
- Code: monospace (dilaporkan pihak ketiga: Commit Mono / Geist Mono — third-party reported), ~13–14px.
- Tidak ada nama font yang dipublikasikan Stackline Lab — jangan karang nama font lain; semua nama di atas adalah nilai third-party reported.
- Radius sudut: tombol pill (dilaporkan radius 9999px — third-party reported). Bayangan: glow lembut di belakang panel. Divider: hairline tipis.

## 5. LAYOUT UMUM
- Centred single column, vertical rhythm yang lega dan tenang; satu dark register di seluruh halaman.
- Hero di tengah dengan headline serif sangat besar; code window gelap dan email mockup putih sebagai satu-satunya "product photography".
- Konsistensi sangat tinggi: satu dark register, satu treatment border, satu bentuk tombol (pill), satu hierarki tipe. Warna saturasi hanya di dalam glow atmosferik dan mockup email putih.
- Karakter visual: editorial luxury bertemu developer tooling — headline serif ala sampul majalah di atas panggung hitam kosong, dengan code window dan email mockup sebagai visual produk.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (logo Stackline Lab, Features, Resources, Docs, Pricing, Changelog, Enterprise, Sign In, Get Started)
2. Hero — "Email for developers" + subhead + "Explore Enterprise" + widget "Send a test email" + contoh kode bertab
3. Social proof line — "Companies of all sizes trust Stackline Lab to deliver their most important emails."
4. Integrate — "A simple, elegant interface so you can start sending emails in minutes…"
5. First-class developer experience
6. Test mode
7. Modular webhooks
8. Write using a delightful editor (+ email mockup putih)
9. Go beyond editing
10. Contact management
11. Broadcast analytics
12. Develop emails using React
13. Reach humans, not spam folders (deliverability list)
14. Everything in your control
15. Beyond expectations
16. Closing CTA — "Email reimagined. Available today."
17. Footer — lima kolom + alamat
- CATATAN: testimonial Guillermo Rauch (CEO, Vercel) tercatat di catatan Tole TAPI Fase 0 menyatakan tidak ada teks quote/testimonial pelanggan terlihat di homepage — KONFLIK (lihat section 12). Build mengikuti Fase 0: testimonial TIDAK dibangun di homepage.
- Halaman /pricing: H1 "Pricing" → paragraf pertama → kartu paket (Free / Pro / Scale / Enterprise).
- Halaman /about: H1 "Our mission" → paragraf pertama. Isi selanjutnya TIDAK tercatat — lihat section 12.

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark/logo Stackline Lab. Tengah: Features, Resources, Docs, Pricing, Changelog, Enterprise. Kanan: tautan "Sign In" dan tombol "Get Started".
- Dropdown/mega-menu: TIDAK tercatat apakah ada — lihat section 12.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Headline besar serif, centred (verbatim, per catatan Tole): "Email for developers"
- Subhead (verbatim, per Fase 0 — observasi browser live, paling baru): "The best API to reach humans instead of spam folders. Build, test, and deliver transactional and marketing emails at scale."
  - KONFLIK: catatan Tole mencatat subhead berbeda: "The best way to reach humans instead of spam folders. Deliver transactional and marketing emails at scale." Build mengikuti Fase 0 — lihat section 12.
- Tombol di hero: hanya "Explore Enterprise" yang terekam di fetched text Tole. TIDAK ADA tombol "Get started" yang terekam di hero (satu-satunya aksi self-serve yang terekam adalah tombol "Get Started" di header/nav).
  - Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH tombol "Get started" di hero sebagai "fix" audit — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah elemen: replika TIDAK menambahkan tombol hero. Penyimpangan sadar ini dicatat di laporan verifikasi.
- Widget "Send a test email" (per Fase 0): ada di homepage; tampilannya direplikasi saja — TIDAK mengirim apa pun. Field/placeholder/label di dalam widget TIDAK tercatat — lihat section 12.
- Contoh kode bertab (per Fase 0): tab bahasa Node.js, Python, Ruby, Go, PHP, Java, .NET, cURL, Rust, Elixir. ISI contoh kode tiap tab TIDAK tercatat di kedua sumber — lihat section 12; replika menampilkan tab-tabnya dengan penanda, JANGAN mengarang contoh kode.
- Elemen video: halaman berisi 4 elemen video, semuanya melaporkan "Unable to play media." [disabled] pada observasi live 23 Nov 2026 dan Fase 0 — tidak ada yang main. ISI videonya TIDAK teramati; replika menampilkan penanda video, JANGAN mengarang isi videonya.

### 7.3 Social proof line
- Teks (verbatim, per catatan Tole): "Companies of all sizes trust Stackline Lab to deliver their most important emails."
- Logo strip customer: TIDAK ada logo yang terekam di fetched text Tole (audit mencatat "single testimonial, no logo strip in fetched text" sebagai temuan) dan Fase 0 tidak mencatat logo strip. Jangan dibuat — lihat section 12.

### 7.4 Integrate
- Judul (verbatim): "Integrate" — catatan Tole menempatkan judul ini di atas copy berikut; apakah judul section-nya persis "Integrate" atau bagian dari kalimat, tidak sepenuhnya terverifikasi — lihat section 12.
- Copy (verbatim): "A simple, elegant interface so you can start sending emails in minutes. It fits right into your code with SDKs for your favorite programming languages."

### 7.5 First-class developer experience
- Judul (verbatim): "First-class developer experience"
- Copy (verbatim): "We are a team of engineers who love building tools for other engineers. Our goal is to create the email platform we've always wished we had — one that *just works*."

### 7.6 Test mode
- Judul (verbatim): "Test mode"
- Copy (verbatim): "Simulate events and experiment with our API without the risk of accidentally sending real emails to real people."
- Tautan teks: "Learn more" (destinasi TIDAK tercatat).

### 7.7 Modular webhooks
- Judul (verbatim): "Modular webhooks"
- Copy (verbatim): "Receive real-time notifications directly to your server. Every time an email is delivered, opened, bounces, or a link is clicked."
- Tautan teks: "Learn more" (destinasi TIDAK tercatat).

### 7.8 Write using a delightful editor
- Judul (verbatim): "Write using a delightful editor"
- Copy (verbatim): "A modern editor that makes it easy for anyone to write, format, and send emails. Visually build your email and change the design by adding custom styles."
- Email mockup putih kompak: label "Styles, Test, Send" dengan field "From hello@stacklinelab.example", "To Newsletter", "Subject Weekly Newsletter".

### 7.9 Go beyond editing
- Judul (verbatim): "Go beyond editing"
- Copy (verbatim): "Group and control your contacts in a simple and intuitive way. Straightforward analytics and reporting tools that will help you send better emails."

### 7.10 Contact management
- Judul (verbatim): "Contact management"
- Copy (verbatim): "Import your list in minutes, regardless the size of your audience. Get full visibility of each contact and their personal attributes."
- Tautan teks: "Learn more" (destinasi TIDAK tercatat).

### 7.11 Broadcast analytics
- Judul (verbatim): "Broadcast analytics"
- Copy (verbatim): "Unlock powerful insights and understand exactly how your audience is interacting with your broadcast emails."
- Tautan teks: "Learn more" (destinasi TIDAK tercatat).

### 7.12 Develop emails using React
- Judul (verbatim): "Develop emails using React"
- Copy (verbatim): "Create beautiful templates without having to deal with <table> layouts and HTML. Powered by react-email, our open source component library."

### 7.13 Reach humans, not spam folders (deliverability)
- Judul (verbatim): "Reach humans, not spam folders"
- Daftar fitur deliverability — sembilan item tercatat (audit Tole menyebut "eight" tapi mendaftarkan sembilan — lihat section 12). Tiap item: bold lead-in + satu kalimat deskripsi; deskripsi lengkap HANYA tercatat untuk "Faster time to inbox", sisanya hanya lead-in (kalimat deskripsinya TIDAK tercatat — jangan dikarang):
  - "Proactive blocklist tracking"
  - "Faster time to inbox" — "Send emails from the region closest to your users. Reduce delivery latency with North American, South American, European, and Asian regions."
  - "Build confidence with BIMI"
  - "Managed dedicated IPs"
  - "Dynamic suppression list"
  - "IP and domain monitoring"
  - "Verify DNS records"
  - "Battle-tested infrastructure"
  - "Prevent spoofing with DMARC"
- Catatan Tole: sebagian kalimat di section ini terpotong di live fetch (mis. "added to a such as those offered by with removal requests generated by Stackline Lab") — menunjukkan inline link/gambar yang labelnya hilang di beberapa render path; kalimat lengkapnya TIDAK tercatat — jangan dilengkapi dengan tebakan.

### 7.14 Everything in your control
- Judul (verbatim): "Everything in your control"
- Copy (verbatim): "All the features you need to manage your email sending, troubleshoot with detailed logs, and protect your domain reputation – without the friction."

### 7.15 Beyond expectations
- Judul (verbatim): "Beyond expectations"
- Copy (verbatim): "Stackline Lab is driving remarkable developer experiences that enable success stories, empower businesses, and fuel growth across industries and individuals."

### 7.16 Closing CTA
- Kalimat penutup besar serif (verbatim): "Email reimagined. Available today."
- Tombol di closing CTA: copy persis TIDAK tercatat di kedua sumber (generation prompt lama Tole mengarang tombol "Get started" di sini — itu bukan observasi). Replika menampilkan kalimat penutup dengan tautan "Get Started" di header saja; tombol closing TIDAK ditambahkan — lihat section 12.

### 7.17 Footer
- Lima kolom dengan heading: Features, Resources, Company, Help, Community — label tiap kolom seperti di section 2.
- Alamat (verbatim): 2261 Market Street #5039, San Francisco, CA 94114
- Baris copyright TIDAK tercatat — jangan dibuat (lihat section 12).
- URL tiap tautan footer TIDAK tercatat — tautan di replika memakai href "#" dengan komentar penjelas, kecuali About/Pricing yang mengarah ke halaman yang dibangun.

### 7.18 Halaman /pricing
- H1 (verbatim, per Fase 0): "Pricing"
- Paragraf pertama (verbatim, per Fase 0): "Start sending emails for free. Upgrade when you need more."
  - KONFLIK: catatan Tole mencatat kalimat pembuka berbeda: "Start for free and scale as you grow." Build mengikuti Fase 0 — lihat section 12.
- Paket (per catatan Tole, dari live pricing page, diverifikasi via search 22 Nov 2026):
  - Free $0/mo — 3,000 emails/mo, 100 emails a day, 3 domains, 3 inboxes
  - Pro $20/mo — 50,000 emails/mo, extra emails $0.90/1,000
  - Scale $90/mo — 100,000 emails/mo
  - Enterprise — custom, "Performance at any scale"
- Detail paket lain (CTA tiap paket, fitur lengkap, FAQ, dll.) TIDAK tercatat — lihat section 12.

### 7.19 Halaman /about
- H1 (verbatim, per Fase 0): "Our mission"
- Paragraf pertama (verbatim, per Fase 0): "To be the interface between developers and their customers' inboxes."
- Isi selanjutnya TIDAK tercatat — lihat section 12; halaman dibangun dengan H1 + paragraf pertama + header/footer yang sama.

## 8. KOMPONEN & INTERAKSI
- Pill buttons: pill transparan dengan hairline border; aksi utama near-white di atas hitam. "Get Started" di header; "Explore Enterprise" di hero.
- Code windows: shell gelap dengan hairline traffic-light dots, tipe monospace — "product shot" di area hero/integrate.
- Tab kode: tiga belas tab bahasa — Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP (terverifikasi live 23 Nov 2026; klaim lama "sepuluh tab" salah). Perilaku tab: klik mengganti contoh kode secara instan (tab terpilih ber-outline putih) + ada sub-tab (mis. Flask/FastAPI di bawah Python); isi contoh kode tiap tab TIDAK tercatat, jadi tab di replika menampilkan penanda, bukan contoh karangan.
- Widget "Send a test email": tampilannya direplikasi saja; TIDAK mengirim email apa pun. Field/placeholder di dalamnya TIDAK tercatat.
- Email mockup cards: kartu putih kompak (Styles / Test / Send, field From/To/Subject) di atas canvas hitam.
- Feature cards / list rows: fitur deliverability sebagai daftar seragam dengan bold lead-in dan satu kalimat deskripsi; spacing konsisten, teks sekunder muted.
- Links: tautan teks "Learn more" berulang di bawah blok fitur; destinasi TIDAK tercatat.
- Elemen video: 4 elemen video, semuanya "Unable to play media." [disabled] pada observasi live 23 Nov 2026 dan Fase 0 — tidak ada yang main; isi TIDAK teramati; replika menampilkan penanda video saja.
- Animasi (terverifikasi observasi live 23 Nov 2026, §8A): tab kode dan tab template swap secara instan; widget "Send a test email" menambahkan entri HTTP 200 baru di atas daftar respons; live feed test-mode menambah entri seiring waktu (~23 detik ke entri baru pertama yang teramati); kubus hero STATIS (tidak berputar dalam 5 detik); logo/testimonial marquee punya markup duplikasi tapi gerakan lateral TIDAK teramati di cloud browser. Scroll reveal TIDAK tertangkap (section muncul sudah utuh). Klaim lama generation prompt ("fade-and-rise halus saat scroll", "glow low-opacity yang bergerak sangat pelan") TIDAK terverifikasi dan TIDAK dibangun.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-and-rise per section saat scroll | scroll | Tiap section memudar dan naik halus saat scroll (klaim generation prompt lama); observasi live 23 Nov 2026: scroll reveal tidak tertangkap — section muncul sudah utuh saat masuk tampilan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Glow warna low-opacity drift pelan | auto | Glow warna lembut bergerak sangat pelan di atas section terpilih | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Code window typed-line effect saat load | load | Baris kode diketik baris demi baris di jendela kode saat load | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Pill buttons brightness lift saat hover | hover | Tombol pill sedikit lebih terang saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Hairline borders brighten saat card hover | hover | Border hairline kartu sedikit lebih terang saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Smooth anchor scroll | klik | Klik anchor menggulir halaman dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Tab kode 13 bahasa ganti contoh | klik | Klik tab (Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP) — tab terpilih mendapat outline putih; panel kode berganti instan ke sample bahasa itu; contoh Python teramati: "import Stackline Lab", "Stackline Lab.api_key=\"re_xxxxxxxxx\"", "from\":\"hello@stacklinelab.example\"…" | selesai di screenshot sesaat setelah klik (<~1 detik); durasi persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) — KONFLIK: jumlah tab 13 vs 10 di spec lama, lihat §12 |
| 8 | Parallax hero | scroll | Tidak ada parallax hero | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Elemen video (4 video) | auto | 4 elemen video di halaman, semuanya "Video — Unable to play media." [disabled]; tidak ada yang main; isi, autoplay, dan loop tidak teramati | tidak tercatat | BELUM TERAMATI — perlu pass Chrome Jo: putar elemen video, cek autoplay/loop/kontrol dan isinya |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Hero kubus 3D | load | Kubus 3D gelap dengan glowing edges di tengah di bawah "Email for developers"; orientasi identik sebelum dan sesudah wait 5 detik — tidak ada rotasi terlihat; tidak ada elemen canvas di halaman | statis selama window 5 detik; durasi/easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 13 | Code-sample sub-tabs | klik | Klik sub-tab (mis. "Flask"/"FastAPI" di bawah Python) — pola panel swap instan yang sama seperti baris 7 | selesai di screenshot sesaat setelah klik (<~1 detik); durasi persis tidak tercatat | Terverifikasi (pola swap instan sama seperti baris 7; klik sub-tab sendiri tidak di-timing terpisah — observasi live 23 Nov 2026) |
| 14 | Widget "Send a test email" | klik | Klik "Send test email" (test mode, hello@stacklinelab.example) menambahkan entri baru "HTTP 200: { \"id\":\"6672d69f-dcee-4d5b-aea3-fb09df8d6ab3\" }" di atas daftar respons; entri lama bergeser turun satu baris; tidak ada spinner/loading state tertangkap; ini test-mode call widget demo sendiri, bukan email sungguhan | selesai di screenshot sesaat setelah klik (<~1 detik); durasi persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 15 | Test-mode live feed | auto (waktu) | Event feed (Delivered/Clicked/Opened/Complained/Bounced) bertimestamp 05:31:30 saat load; entri baru "Delivered — 05:31:53 — to hello@stacklinelab.example, subject Welcome" muncul kemudian — feed menambah entri seiring waktu | entri baru pertama teramati ~23 detik setelah load; interval persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 16 | React-email template tabs | klik | Klik tab template (mis. "reset-password.tsx") — teks tab terpilih berubah biru; panel preview berganti instan ke preview email password-reset ("Hi user, Someone recently requested a password change…", tombol Reset password) | selesai di screenshot sesaat setelah klik (<~1 detik); durasi persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 17 | Logo / testimonial marquee | auto | Logo customer diduplikasi 4× (Raycast, Replit) dan kartu testimonial diduplikasi 3× (Infisical, Mintlify, MrBeast, Gumroad, dll.) — markup infinite-marquee klasik — tapi tidak ada gerakan lateral yang teramati di screenshot yang diambil | tidak tercatat | BELUM TERAMATI — gerakan lateral belum terkonfirmasi; perlu Chrome Jo (lihat §12) |

- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat di landing publik. Pagination/load more/infinite scroll — tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Sign In" / "Get Started" → area yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait.
- Widget "Send a test email": tampilannya direplikasi saja; tidak ada pengiriman yang dilakukan saat observasi, dan replika TIDAK mengirim apa pun.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (media query: nav merapat, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA self-serve ("Get started") di hero — hanya "Explore Enterprise" yang terekam; satu-satunya aksi self-serve adalah tombol "Get Started" di header/nav.
- Tidak ada teks quote/testimonial pelanggan di homepage (per Fase 0 — observasi browser live; catatan Tole mencatat satu testimonial, KONFLIK di section 12; build mengikuti Fase 0).
- Tidak ada logo strip customer yang terekam di homepage.
- Tidak ada sinyal harga (pricing) di homepage.
- Tidak ada video yang bisa diputar, audio, peta, penampil 3D, atau embed di homepage — hanya elemen video yang melaporkan "Unable to play media".
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang se-situs (terkonfirmasi Fase 0).
- Tidak ada form (selain tampilan widget "Send a test email" yang tidak mengirim), kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH hero CTA "Get started", menambahkan anchor free-tier "$0/mo, 3,000 emails/mo" di bawah hero CTA, memberi aria-label deskriptif pada tiap "Learn more", dan "memperbaiki" kontras teks muted — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan hero CTA, TIDAK menambahkan anchor free-tier di homepage, TIDAK mengubah kontras teks muted, dan TIDAK menambahkan aria-label karangan. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: catatan Tole: "The best way to reach humans instead of spam folders. Deliver transactional and marketing emails at scale." Fase 0 (browser live, 22 Nov 21:20–21:26 WIB): "The best API to reach humans instead of spam folders. Build, test, and deliver transactional and marketing emails at scale." Build mengikuti Fase 0 (observasi live langsung, paling baru). Kemungkinan copy hero berubah antara fetch Tole (09:57 UTC) dan Fase 0, atau salah satu sumber salah baca; perlu cek ulang live.
- KONFLIK TESTIMONIAL: catatan Tole mencatat testimonial lengkap: "Stackline Lab is transforming email for developers. Simple interface, easy integrations, handy templates. What else could we ask for." — Guillermo Rauch, CEO at Vercel, plus tautan "Send with Next.js". Fase 0 menyatakan: "Tidak ada teks quote/testimonial pelanggan terlihat di homepage." Build mengikuti Fase 0: testimonial TIDAK dibangun. Perlu cek ulang live apakah testimonial ada di bawah fold atau sudah dihapus.
- KONFLIK PARAGRAF PERTAMA /pricing: catatan Tole: "Start for free and scale as you grow." Fase 0: "Start sending emails for free. Upgrade when you need more." Build mengikuti Fase 0.
- H1 hero "Email for developers": hanya tercatat di catatan Tole (text fetch); Fase 0 tidak mencatat H1 hero. Tidak ada konflik langsung — dipakai apa adanya, tapi perlu verifikasi ulang live.
- Judul section "Integrate": penempatan judul di atas copy SDK tercatat di Tole; apakah itu judul section persis atau bagian dari kalimat tidak sepenuhnya terverifikasi.
- Deliverability: audit Tole menyebut "eight" fitur tapi mendaftarkan sembilan item; replika memakai sembilan item yang terdaftar. Deskripsi satu kalimat hanya tercatat untuk "Faster time to inbox"; deskripsi delapan item lain TIDAK tercatat. Sebagian kalimat di section ini terpotong di live fetch (inline link/gambar yang labelnya hilang) — kalimat lengkap TIDAK tercatat, jangan dilengkapi.
- Widget "Send a test email": field, placeholder, label, dan perilaku submit TIDAK tercatat di kedua sumber. Replika menampilkan tampilannya saja dengan penanda; tidak mengirim apa pun.
- Contoh kode bertab: isi contoh kode tiap bahasa (Node.js, Python, Ruby, Go, PHP, Java, .NET, cURL, Rust, Elixir) TIDAK tercatat di kedua sumber. Replika menampilkan tab-tabnya dengan penanda; JANGAN mengarang contoh kode.
- Elemen video: isi video TIDAK teramati (hanya "Unable to play media"); replika menampilkan penanda video saja.
- Dropdown nav (Features, Resources, dst.): ada/tidak dan isinya TIDAK tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber.
- Logo strip customer: tidak ada logo yang terekam di kedua sumber; apakah strip logo ada tapi image-only (tidak ter-fetch) TIDAK terverifikasi.
- Footer: URL tiap tautan TIDAK tercatat; baris copyright / baris bawah footer (teks hak cipta, tahun) TIDAK tercatat — generation prompt lama Tole menulis "© 2026 Stackline Lab" tapi itu BUKAN observasi, jadi tidak dibangun. Pengelompokan label ke lima kolom tercatat lengkap di Fase 0 (heading + label), jadi pengelompokan di replika mengikuti Fase 0.
- Tombol closing CTA "Email reimagined. Available today.": copy persis tombol TIDAK tercatat; generation prompt lama Tole mengarang tombol "Get started" di sini — tidak dibangun.
- Halaman /pricing: detail paket selain yang di section 7.18 (CTA tiap paket, fitur lengkap, FAQ, toggle bulanan/tahunan) TIDAK tercatat.
- Halaman /about: isi selain H1 + paragraf pertama TIDAK tercatat.
- Halaman lain yang ditautkan dari nav/footer (Features, Resources, Docs, Changelog, Enterprise, dan semua tautan footer) TIDAK dibangun pada pass ini — isi tidak tercatat; tautan memakai href "#" dengan komentar penjelas, kecuali Pricing dan About yang dibangun.
- Semua nilai hex dan nama font: third-party reported (Emblematic, Fudge, Open Design, Nov 2026), bukan dari Stackline Lab dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: Sign In / Get Started mengarah ke area yang di-gate — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: logo Stackline Lab, screenshot produk, dan foto tidak bisa disalin mentah — replika memakai wordmark teks dan mockup yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK JUMLAH TAB KODE (observasi live 23 Nov 2026, Fase 2 batch 1): spec lama mencatat 10 tab bahasa (Node.js, Python, Ruby, Go, PHP, Java, .NET, cURL, Rust, Elixir); live: 13 bahasa (Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP). Build memakai 10 tab — perlu perbaikan build.
- KONFLIK ISI CONTOH KODE: §12 lama menyatakan isi contoh kode tiap bahasa TIDAK tercatat; observasi live 23 Nov 2026 mengamati contoh Python ("import Stackline Lab", "Stackline Lab.api_key=\"re_xxxxxxxxx\"", "from\":\"hello@stacklinelab.example\"…"). Isi contoh 12 bahasa lain tetap TIDAK tercatat.
- KONFLIK VIDEO: klaim lama "demo looping yang di-mute" (§8 / §8A baris 9 lama); observasi live 23 Nov 2026: 4 elemen video, semuanya "Unable to play media." [disabled], tidak main. Isi video tetap tidak teramati — perlu pass Chrome Jo.
- KONFLIK MARQUEE / LOGO STRIP & TESTIMONIAL: §11 lama menyatakan tidak ada logo strip customer yang terekam; observasi live 23 Nov 2026: logo customer diduplikasi 4× (Raycast, Replit) dan kartu testimonial diduplikasi 3× (Infisical, Mintlify, MrBeast, Gumroad, dll.) — markup infinite-marquee klasik — tapi gerakan lateral tidak terlihat di screenshot. Keberadaan strip/testimonial di homepage dan gerakan marquee belum terkonfirmasi — perlu Chrome Jo.
- KONFLIK WIDGET "Send a test email": §12 lama menyatakan perilaku submit widget TIDAK tercatat; observasi live 23 Nov 2026: klik "Send test email" (test mode, hello@stacklinelab.example) menambahkan entri baru "HTTP 200" di atas daftar respons dan entri lama bergeser turun; live feed menambah entri "Delivered" baru ~23 detik setelah load. Replika tetap display-only (tidak mengirim).
- HERO KUBUS 3D (baru, observasi live 23 Nov 2026): kubus 3D gelap dengan glowing edges di bawah "Email for developers", statis selama 5 detik, tanpa elemen canvas — tidak tercatat di spec lama dan tidak ada di build. Perlu perbaikan build.
