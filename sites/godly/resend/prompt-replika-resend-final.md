# PROMPT FINAL — REPLIKA 1:1 Stackline Lab (stacklinelab.example)
# URL: https://stacklinelab.example
# JENIS SITUS: SaaS / landing page (email API untuk developer — transactional dan marketing email)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, 09:57 UTC) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Emblematic, Fudge,
# Open Design, Nov 2026), BUKAN dari Stackline Lab dan BUKAN dari observasi visual.
# Spesifikasi lengkap: replika-resend-spesifikasi.md. Laporan perbedaan:
# replika-resend-laporan-beda.md. Replika hasil build:
# Stackline Lab/index.html (+ pricing.html, about.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Stackline Lab (https://stacklinelab.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "The best API to reach humans instead of spam folders. Build, test,
  and deliver transactional and marketing emails at scale." tetap begitu. "Email reimagined.
  Available today." tetap begitu. "3,000 emails/mo" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "regardless the size of your audience" (tanpa "of") tetap
  begitu. Truncation atau kalimat terpotong di section deliverability JANGAN dilengkapi.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$20/mo" jangan jadi "$20.00". "50,000 emails/mo"
  jangan jadi "50.000 emails/mo". "100 emails a day" jangan jadi "100 emails/day".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol "Get started"
  di hero — situs yang terekam TIDAK punya tombol CTA self-serve di hero (hanya
  "Explore Enterprise"), meskipun audit format lama merekomendasikannya. JANGAN tambah
  anchor free-tier di bawah hero CTA. JANGAN tambah testimonial/quote pelanggan di
  homepage — Fase 0 menyatakan tidak ada quote terlihat. JANGAN tambah logo strip
  customer. JANGAN tambah tombol di closing CTA (copy tombol tidak tercatat).
- JANGAN UBAH MODEL INTERAKSI. Tab kode aslinya tab yang diklik untuk mengganti contoh —
  jangan dibuat accordion. Widget "Send a test email" aslinya hanya tampilan — jangan
  dibuat mengirim email sungguhan. Elemen video yang melaporkan "Unable to play media"
  jangan dibuat pemutar video yang berfungsi dengan isi karangan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + /pricing +
  /about tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman
  Features/Resources/Docs/Changelog/Enterprise yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Alamat "2261 Market Street #5039, San Francisco, CA 94114"
  aslinya di footer — tetap di footer. Subhead hero tetap di bawah H1, bukan di section lain.
- JANGAN UBAH BERAT FONT. Headline hero aslinya weight 400 (dilaporkan pihak ketiga) —
  jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang teramati — jangan
  menambahkan efek scramble pada headline.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Logo Stackline Lab, screenshot produk, dan foto
  berhak cipta — bangun ulang mockup dari teks terekam (wordmark teks, email mockup
  putih); kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- JANGAN KARANG CONTOH KODE. Isi contoh kode tiap tab bahasa TIDAK tercatat — tampilkan
  tab-tabnya dengan penanda, jangan tulis contoh kode karangan.
- JANGAN KARANG ISI VIDEO. Elemen video hanya melaporkan "Unable to play media" — tampilkan
  penanda, jangan karang isi videonya.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Stackline Lab — https://stacklinelab.example — SaaS / landing page (email API untuk developer).
Dibangun dengan Next.js, di-host di Vercel; pustaka komponen open-source react-email.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch, 09:57 UTC) + Fase 0 22 Nov 2026,
21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://stacklinelab.example Nav: Features, Resources, Docs, Pricing,
Changelog, Enterprise; kanan: "Sign In" dan "Get Started" (mengarah ke area yang
di-gate — tidak dimasuki, tidak dibangun).
- Footer (lima kolom, heading + label terverifikasi di Fase 0): Features (Transactional
  Email, Broadcasts, Audiences, Templates, Domains, Webhooks, API Keys, Multi-Region),
  Resources (Documentation, SDKs, Status, Changelog, Roadmap, Blog, Guides, Customers),
  Company (About, Pricing, Careers, Contact, Brand, Legal), Help (Support, SLA, DPA,
  Terms, Privacy, Security, Cookies), Community (GitHub, X, Discord, LinkedIn, YouTube).
  Alamat footer: 2261 Market Street #5039, San Francisco, CA 94114.
- Konten STATIS + elemen interaktif: widget "Send a test email" dan contoh kode bertab
  (13 tab: Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP;
  klik mengganti contoh kode secara instan). Video: 4 elemen video, semuanya
  "Unable to play media." [disabled] pada observasi live 23 Nov 2026 — tidak main; isi
  videonya TIDAK teramati. Tidak ada audio, peta, atau 3D. Bahasa Inggris saja. Tema gelap; tanpa toggle gelap/terang.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Canvas hitam murni #000000; teks utama near-white #f0f0f0 / #fcfdff; teks muted
warm-grey #a1a4a5; surface #18191c; elevated surface #212629; border hairline
tint biru es rgba(214, 235, 253, 0.19) / #d6ebfd30; aksen mint-green #22ff99
(juga dilaporkan #11ff99); glow low-opacity: orange #ff801f / #ff5900, biru #3b9eff,
kuning #ffc53d, merah #ff2047. Email mockup: kartu putih kompak di atas canvas hitam.
Tidak ada section terang di homepage.

## 4. TIPOGRAFI
Display hero: serif (dilaporkan pihak ketiga: Domaine Display, Klim — third-party
reported), sangat besar (dilaporkan ~76–96px, weight 400, line-height ~1.0).
Section heading/prose: sans geometris (dilaporkan: ABC Favorit, Dinamo — third-party
reported). Body/UI: Inter (dilaporkan — third-party reported), ~16–18px, line-height 1.5.
Code: monospace (dilaporkan: Commit Mono / Geist Mono — third-party reported), ~13–14px.
Tombol pill (dilaporkan radius 9999px — third-party reported).

## 5. LAYOUT UMUM
Centred single column, vertical rhythm lega dan tenang; satu dark register di seluruh
halaman; hero di tengah dengan headline serif sangat besar; code window gelap dan email
mockup putih sebagai satu-satunya "product photography". Konsistensi sangat tinggi:
satu dark register, satu treatment border, satu bentuk tombol (pill), satu hierarki tipe.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero ("Email for developers" + subhead + "Explore Enterprise" + widget
"Send a test email" + contoh kode bertab) → Social proof line → Integrate →
First-class developer experience → Test mode → Modular webhooks → Write using a
delightful editor (+ email mockup putih) → Go beyond editing → Contact management →
Broadcast analytics → Develop emails using React → Reach humans, not spam folders
(deliverability list) → Everything in your control → Beyond expectations →
Closing CTA ("Email reimagined. Available today.") → Footer (lima kolom + alamat).
(TIDAK ADA testimonial di homepage — mengikuti Fase 0; konflik dengan catatan Tole
dicatat di §12.)

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark Stackline Lab. Tengah: Features, Resources, Docs, Pricing, Changelog,
Enterprise. Kanan: "Sign In" + tombol "Get Started".

### Hero
H1: "Email for developers". Subhead (mengikuti Fase 0 — observasi browser live):
"The best API to reach humans instead of spam folders. Build, test, and deliver
transactional and marketing emails at scale."
KONFLIK: catatan Tole mencatat subhead berbeda: "The best way to reach humans instead
of spam folders. Deliver transactional and marketing emails at scale." — lihat §12.
Tombol hero: hanya "Explore Enterprise" yang terekam. TIDAK ADA tombol "Get started"
di hero.
Social proof line: "Companies of all sizes trust Stackline Lab to deliver their most
important emails."
Widget "Send a test email": tampilannya saja (field/placeholder tidak tercatat;
tidak mengirim apa pun). Contoh kode bertab: Node.js, Python, Ruby, Go, PHP, Java,
.NET, cURL, Rust, Elixir — isi contoh kode TIDAK tercatat (penanda, jangan dikarang).
Elemen video: penanda "[Video — unable to play media. Contents not recorded.]".

### Integrate
"A simple, elegant interface so you can start sending emails in minutes. It fits right
into your code with SDKs for your favorite programming languages."

### First-class developer experience
"We are a team of engineers who love building tools for other engineers. Our goal is
to create the email platform we've always wished we had — one that *just works*."

### Test mode / Modular webhooks
"Test mode" — "Simulate events and experiment with our API without the risk of
accidentally sending real emails to real people." — "Learn more".
"Modular webhooks" — "Receive real-time notifications directly to your server. Every
time an email is delivered, opened, bounces, or a link is clicked." — "Learn more".

### Write using a delightful editor
"A modern editor that makes it easy for anyone to write, format, and send emails.
Visually build your email and change the design by adding custom styles."
Email mockup putih: label "Styles, Test, Send"; field "From hello@stacklinelab.example",
"To Newsletter", "Subject Weekly Newsletter".

### Go beyond editing
"Group and control your contacts in a simple and intuitive way. Straightforward
analytics and reporting tools that will help you send better emails."

### Contact management / Broadcast analytics
"Contact management" — "Import your list in minutes, regardless the size of your
audience. Get full visibility of each contact and their personal attributes." —
"Learn more".
"Broadcast analytics" — "Unlock powerful insights and understand exactly how your
audience is interacting with your broadcast emails." — "Learn more".

### Develop emails using React
"Create beautiful templates without having to deal with <table> layouts and HTML.
Powered by react-email, our open source component library."

### Reach humans, not spam folders (deliverability — sembilan item; audit Tole menyebut
"eight" tapi mendaftarkan sembilan)
"Proactive blocklist tracking"; "Faster time to inbox" ("Send emails from the region
closest to your users. Reduce delivery latency with North American, South American,
European, and Asian regions."); "Build confidence with BIMI"; "Managed dedicated IPs";
"Dynamic suppression list"; "IP and domain monitoring"; "Verify DNS records";
"Battle-tested infrastructure"; "Prevent spoofing with DMARC".
Deskripsi satu kalimat hanya tercatat untuk "Faster time to inbox" — sisanya hanya
lead-in, jangan dikarang deskripsinya.

### Everything in your control
"All the features you need to manage your email sending, troubleshoot with detailed
logs, and protect your domain reputation – without the friction."

### Beyond expectations
"Stackline Lab is driving remarkable developer experiences that enable success stories,
empower businesses, and fuel growth across industries and individuals."

### Closing CTA
"Email reimagined. Available today." (copy tombol TIDAK tercatat — jangan tambah tombol.)

### Footer
Lima kolom dengan heading Features, Resources, Company, Help, Community — label tiap
kolom seperti di section 2. Alamat: 2261 Market Street #5039, San Francisco, CA 94114.
Baris copyright TIDAK tercatat (jangan dibuat). URL tiap tautan footer TIDAK tercatat.

### /pricing
H1: "Pricing". Paragraf pertama (mengikuti Fase 0): "Start sending emails for free.
Upgrade when you need more." KONFLIK: catatan Tole mencatat "Start for free and scale
as you grow." — lihat §12.
Paket: Free $0/mo — 3,000 emails/mo, 100 emails a day, 3 domains, 3 inboxes.
Pro $20/mo — 50,000 emails/mo, extra emails $0.90/1,000. Scale $90/mo — 100,000
emails/mo. Enterprise — custom, "Performance at any scale".

### /about
H1: "Our mission". Paragraf pertama: "To be the interface between developers and their
customers' inboxes." Isi selanjutnya TIDAK tercatat (penanda).

## 8. KOMPONEN & INTERAKSI
- Pill buttons: pill transparan dengan hairline border; aksi utama near-white di atas hitam.
- Code windows: shell gelap dengan hairline traffic-light dots, tipe monospace.
- Tab kode: tiga belas tab bahasa (Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP); klik mengganti contoh kode secara instan + sub-tab (Flask/FastAPI); isi kode tidak tercatat.
- Widget "Send a test email": tampilan saja; TIDAK mengirim apa pun.
- Email mockup cards: kartu putih kompak (Styles / Test / Send, field From/To/Subject).
- Deliverability: daftar seragam dengan bold lead-in dan satu kalimat deskripsi.
- Tautan "Learn more" berulang di bawah blok fitur; destinasi TIDAK tercatat.
- Elemen video: melaporkan "Unable to play media" — penanda saja.
- TIDAK ada carousel, autoplay video, atau parallax hero. State empty/loading/error/
  hover sistematis TIDAK tercatat. Filter/sort/search, pagination — tidak tercatat.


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

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu →
halaman terkait; "Sign In"/"Get Started" → area yang di-gate (tidak dimasuki).
Widget "Send a test email" tidak mengirim apa pun.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Fallback responsif dasar di replika adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA self-serve di hero; tidak ada teks quote/testimonial pelanggan
di homepage (per Fase 0); tidak ada logo strip customer yang terekam; tidak ada sinyal
harga di homepage; tidak ada video yang bisa diputar, audio, peta, atau 3D; tidak ada
pengalih bahasa; tidak ada toggle gelap/terang se-situs; tidak ada form (selain tampilan
widget test email yang tidak mengirim), kolom pencarian, keranjang, checkout, popup,
modal, banner cookie, atau newsletter signup. Aplikasi di balik login tidak dibangun.
Rekomendasi "ROBUSTNESS" format lama Tole (tambah hero CTA, tambah anchor free-tier,
"perbaiki" kontras muted, tambah aria-label deskriptif pada "Learn more") SENGAJA
tidak diterapkan — aturan Moy: tiru situs apa adanya.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Tole "The best way to reach humans instead of spam folders.
  Deliver transactional and marketing emails at scale." vs Fase 0 "The best API to reach
  humans instead of spam folders. Build, test, and deliver transactional and marketing
  emails at scale." Build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK TESTIMONIAL: Tole mencatat quote Guillermo Rauch, CEO at Vercel ("Stackline Lab is
  transforming email for developers. Simple interface, easy integrations, handy templates.
  What else could we ask for.") + tautan "Send with Next.js"; Fase 0 menyatakan tidak ada
  quote terlihat di homepage. Build mengikuti Fase 0 (tidak dibangun); perlu cek ulang live.
- KONFLIK PARAGRAF PERTAMA /pricing: Tole "Start for free and scale as you grow." vs
  Fase 0 "Start sending emails for free. Upgrade when you need more." Build mengikuti Fase 0.
- H1 hero "Email for developers": hanya tercatat di catatan Tole; Fase 0 tidak mencatat H1.
- Deliverability: "eight" vs sembilan item; deskripsi hanya tercatat untuk "Faster time to
  inbox"; sebagian kalimat terpotong di live fetch (inline link/gambar yang labelnya hilang).
- Widget "Send a test email": field, placeholder, label, perilaku submit TIDAK tercatat.
- Contoh kode bertab: isi contoh kode tiap bahasa TIDAK tercatat — jangan dikarang.
- Elemen video: isi TIDAK teramati (hanya "Unable to play media").
- Dropdown nav, perilaku header saat scroll, logo strip customer, URL tautan footer,
  baris copyright, tombol closing CTA, detail paket /pricing, isi /about selanjutnya —
  TIDAK tercatat.
- Semua hex dan nama font — third-party reported (Emblematic, Fudge, Open Design),
  bukan dari Stackline Lab.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Judul halaman (title tag) — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi. Halaman di balik login/paywall — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai wordmark teks dan mockup
  dari teks terekam, catat sebagai perbedaan.
- KONFLIK JUMLAH TAB KODE (live 23 Nov 2026): spec lama 10 tab bahasa; live 13 bahasa
  (Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST,
  SMTP). Build memakai 10 tab — perlu perbaikan build.
- KONFLIK ISI CONTOH KODE: isi contoh tiap bahasa dulu TIDAK tercatat; live 23 Nov 2026
  mengamati contoh Python ("import Stackline Lab", "Stackline Lab.api_key=\"re_xxxxxxxxx\"",
  "from\":\"hello@stacklinelab.example\"…"). Isi 12 bahasa lain tetap TIDAK tercatat.
- KONFLIK VIDEO: klaim lama "demo looping yang di-mute"; live 23 Nov 2026: 4 elemen
  video, semuanya "Unable to play media." [disabled], tidak main. Isi tetap tidak
  teramati — perlu pass Chrome Jo.
- KONFLIK MARQUEE / LOGO STRIP & TESTIMONIAL: §11 lama menyatakan tidak ada logo strip
  customer yang terekam; live 23 Nov 2026: logo customer diduplikasi 4× (Raycast,
  Replit) dan kartu testimonial diduplikasi 3× (Infisical, Mintlify, MrBeast, Gumroad,
  dll.) — markup infinite-marquee klasik — tapi gerakan lateral tidak terlihat.
  Keberadaan strip/testimonial dan gerakan marquee belum terkonfirmasi — perlu Chrome Jo.
- KONFLIK WIDGET "Send a test email": perilaku submit dulu TIDAK tercatat; live 23 Nov
  2026: klik "Send test email" (test mode) menambahkan entri baru "HTTP 200" di atas
  daftar respons, entri lama bergeser turun; live feed menambah entri "Delivered" baru
  ~23 detik setelah load. Replika tetap display-only.
- HERO KUBUS 3D (baru, live 23 Nov 2026): kubus 3D gelap dengan glowing edges di bawah
  "Email for developers", statis 5 detik, tanpa elemen canvas — tidak tercatat di spec
  lama dan tidak ada di build. Perlu perbaikan build.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (Stackline Lab/index.html).
- Halaman /pricing dan /about: bangun sesuai section 7.18–7.19 dengan header/footer yang sama
  (Stackline Lab/pricing.html, Stackline Lab/about.html); isi yang tidak tercatat memakai penanda
  "[…not recorded…]" — jangan dikarang.
- Halaman lain (Features, Resources, Docs, Changelog, Enterprise, dan semua tautan footer):
  TIDAK dibangun pada pass ini (isi tidak tercatat); tautan nav/footer ke halaman tersebut
  memakai href "#" dengan komentar penjelas, kecuali Pricing dan About yang dibangun.
- Halaman login/signup: TIDAK dibangun (area di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai wordmark teks dan mockup yang dibangun ulang dari teks terekam,
  catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-resend-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-resend-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-resend-final.md` — file ini.
4. Replika hasil build: `Stackline Lab/index.html`, `Stackline Lab/pricing.html`, `Stackline Lab/about.html`.
