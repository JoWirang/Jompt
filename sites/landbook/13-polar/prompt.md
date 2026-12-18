# RelayFlow Systems

- **URL:** https://relayflowsystems.example
- **Gallery:** the gallery
- **Type:** SaaS / web app / dashboard — billing platform untuk perusahaan AI (landing page produk)
- **Author:** agot
- **Source:** DPS/prompt-library (13-polar)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
RelayFlow Systems (https://relayflowsystems.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Kalau situs aslinya menulis sesuatu dengan ejaan
  tertentu, tulis ejaan itu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "5% + 50¢ per transaction" jangan jadi "5% + 50c".
  "$20 /mo" jangan jadi "$20/bulan". "99.99% uptime" jangan jadi "99.9%".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN TAMBAH WARNA. Situs ini sengaja flat hitam-putih tanpa aksen warna apa pun —
  jangan tambah warna aksen.
- JANGAN UBAH MODEL INTERAKSI. Pricing aslinya tampil sekaligus sebagai tabel 4 tier —
  jangan dibuat accordion atau tab. Logo row dan stats tampil sebagai teks — jangan
  mengarang animasi count-up atau marquee bila tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Homepage tetap homepage; halaman fitur, field guide,
  dan Docs adalah halaman terpisah — jangan jadikan semuanya satu halaman panjang, dan
  jangan membangun halaman yang isinya tidak tercatat (mengarang isi = dilarang).
- JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu.
- JANGAN UBAH BERAT FONT. Berat font persis per elemen tidak terverifikasi — jangan
  membuat headline extra-bold secara sembarangan.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Gambar chart yang masih loading di observasi diganti
  pengganti sederhana dan dicatat sebagai perbedaan — jangan membekukan keadaan loading
  sebagai desain final.
- JANGAN GANTI FOTO/LOGO DENGAN SEMBARANGAN. Logo dan grafik asli berhak cipta —
  gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
RelayFlow Systems — https://relayflowsystems.example — SaaS / dashboard, billing platform untuk perusahaan AI.
the gallery: 5 saves, Verified Nov 16; Category Landing; styles Big Footer, Black & White;
industries Finance, Tech; typography Sans Serif; types SaaS, Software; platform
a CMS (as shown on the detail page); Sections 13, Headlines 10, History 1.
the gallery detail: https://relayflowsystems.example

## 2. PETA SITUS
BANYAK HALAMAN. Homepage — https://relayflowsystems.example — ditiru dulu. Halaman fitur (isi TIDAK
tercatat): Usage Billing, Subscriptions, Merchant of Record, Seats, Credits, Benefits,
Trials, Discounts, Cost Insights, Finance. Field guide 10 bab (isi TIDAK tercatat):
Billing as code, Events, Meters, Local-first, Identities, Guardrails, Simulations,
Credits, Entitlements, Bring your own PSP. Pricing ada di homepage; Docs ditautkan
dari header/footer. Juga https://relayflowsystems.example (isi TIDAK tercatat). Urutan replikasi
menurut Fase 0: Home + Usage Billing + Pricing + Docs. Di balik login: dashboard
billing (Sign in / Get Started) — TIDAK dibangun. Konten STATIS dengan animasi
dashboard/metering simulasi (ilustrasi, bukan data live). Tanpa video/audio/peta/3D.
Inggris saja. Tanpa toggle gelap/terang.
KONFLIK (perlu dicek ulang di situs asli): header menurut research — Products,
Customers, Pricing, Docs, Company, Log in, "Create account"; menurut Fase 0 —
Features (dropdown), Docs, Blog, Company, Sign in, Get Started. Footer menurut
research — Products, Company, Resources, Legal; menurut Fase 0 — Features, Resources
(Integrate, Why RelayFlow Systems, Merchant of Record, Pricing, Downloads), Company (About,
CodeHub, X, Brand Assets, Legal), Support (Docs, Contact, Service Status). Fase 0
mencatat "Gelap by design" sementara research mencatat hero putih — replika mengikuti
research file.

## 3. PALET WARNA (perkiraan visual)
Palet the gallery (verbatim, grayscale only): #131313, #767676, #343434, #525252,
#9A9A9A, #BBBBBB, #D7D7D7. Latar putih (hero dan sebagian besar section) dan hitam
(footer dan blok gelap). Teks utama hitam di atas putih, putih di atas hitam. Teks
sekunder/label abu-abu. TIDAK ADA warna aksen — flat hitam-putih.

## 4. TIPOGRAFI
Sans Serif only (the gallery). Tidak ada nama font-family yang dipublikasikan — jangan
karang nama font. Live: tight, plain grotesque sans throughout; small grey uppercase
labels; black-on-white dan white-on-black blocks; no decorative serif. Berat font
persis per elemen TIDAK terverifikasi.

## 5. LAYOUT UMUM
Satu halaman panjang (homepage), container di tengah, section demi section sesuai §6.
Header satu baris: logo kiri, menu tengah, Log in + tombol hitam "Create account"
kanan. Hero putih; kartu preview dashboard; logo row; features carousel; stats band;
pricing 4 tier; CTA; footer hitam. Tidak ada loader yang tercatat.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header → Hero (putih) + kartu preview dashboard → Logo row → "Sell anything. Price
it however you want." → Features carousel → "Built for scale." (stats band) →
"Get paid anywhere." → Testimonials → Pricing → CTA ("The easiest path to revenue.")
→ Footer (hitam).
the gallery sections (13): Footer, CTA, CTA, Pricing, Testimonial, Testimonial,
Features, Features, Features, Features, Features, Features, Hero.
the gallery headlines (10, verbatim): "Billing platform for the intelligence era.";
"RelayFlow Systems's global scale, reliability, and security — now available for everyone.";
"Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra,
and software."; "Sell anything. Price it however you want."; "Built for scale.";
"Get paid anywhere."; "Built on top of RelayFlow Systems. Loved by developers.";
"Trusted by thousands of teams."; "The easiest path to revenue.";
"Ship the product, skip the billing." — tiga headline terakhir penempatannya di
halaman TIDAK terverifikasi; jangan menempatkannya sembarangan.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "RelayFlow Systems". Menu (research, berurutan): Products, Customers, Pricing,
Docs, Company. Kanan: "Log in", tombol hitam "Create account". Dropdown tidak
terverifikasi (Fase 0 mencatat "Features (dropdown)").

### Hero (putih)
"Billing platform for the intelligence era."
"Checkout. Subscriptions. Meters. Taxes. Everything to monetize AI agents, infra, and software."
Tombol: "Start building" dan "Read the docs". Di bawah tombol: "No credit card required".

### Kartu preview dashboard
Label "Dashboard". Angka: "$1,000,000 / $1,000,000 / $1,000,000". Tabel
"Subscriptions" dengan baris: "Max, Pro, Team". Detail lain TIDAK tercatat.

### Logo row
"Opalis", "Corebrane", "Vertexa", "Basewell", "Prismic Labs", "LinkChain", "Emberscan",
"Lineward", "Raymark", "Drawboard", "Notewell", "Zipline Apps". Label pengantar TIDAK tercatat.

### "Sell anything. Price it however you want."
"Subscriptions, Meters, One-time payments, Usage-based billing".
"Pricing that scales with you." Deskripsi per item TIDAK tercatat.

### Features carousel
Enam kartu, judul: "Checkout", "Subscriptions", "Meters", "Taxes", "Global payments",
"Analytics". Deskripsi per kartu TIDAK tercatat.

### "Built for scale."
"Global scale, reliability, and security — now available for everyone."
(Catatan: headline the gallery terkait berbunyi "RelayFlow Systems's global scale, reliability, and
security — now available for everyone." — dengan "RelayFlow Systems's".)
Stats: "99.99% uptime", "150+ countries", "135+ currencies", "40+ payment methods".

### "Get paid anywhere."
"Accept payments from anywhere in the world."

### Testimonials
Tercatat (sebagian, "as captured"): "RelayFlow Systems is the easiest way to monetize AI agents."
dst. Nama, jabatan, dan isi lengkap TIDAK tercatat — jangan dikarang.

### Pricing (di homepage)
"Pricing" — "Start free. Pay as you grow."
- "Starter" — "Free" — "5% + 50¢ per transaction"
- "Pro" — "$20 /mo" — "3.8% + 40¢ per transaction"
- "Growth" — "$100 /mo" — "3.6% + 35¢ per transaction"
- "Scale" — "$400 /mo" — "3.4% + 30¢ per transaction"
- "Startup" — "Free for 12 months" — "For early-stage startups."
Fitur per tier, tombol per tier, catatan kaki TIDAK tercatat.

### CTA
"The easiest path to revenue." Tombol: "Start building" / "Talk to sales".

### Footer (hitam)
Kolom (research): Products, Company, Resources, Legal, social icons.
"© 2025 RelayFlow Systems Software Inc." Tautan individual per kolom TIDAK tercatat verbatim.

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Angka dashboard berdetak (live ticking, random walk) | auto, kontinu | "Next charge" $20,931.17 → $20,941.05 (+$9,88 selama ~1 menit observasi); section 03 "Inference cost" $7,109.98 → $7,104.62 (TURUN — simulated random walk, BUKAN count-up monotonik); angka lain (9.22B tokens, $18,442.05 revenue, 61% gross margin) tidak berubah antar view; di replika dibangun sebagai tampilan statis | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Code typewriter, section 01 "Every token becomes revenue" | auto, loop, saat section terlihat | Kode di kartu "Lumenta in production" mengetik karakter demi karakter dengan block cursor ▍ ("events.i▍", "events.ingest({ na▍" → lengkap "events.ingest({ name: 'ai.tokens', value: 1204 })", cursor hilang); teks parsial di view sebelumnya menunjukkan ia menghapus dan mengetik ulang | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Features carousel | klik "Next features" / "Previous features" | Baris kartu slide horizontal ke kiri sekitar satu kartu per klik ("Usage Billing" pindah sebagian keluar tepi kiri, "Credits" masuk ke view); isi kartu selebihnya tidak berubah; tidak ada frame mid-slide yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Header nav + tombol "Create account" | klik | Tautan teks + tombol hitam "Create account"; dropdown tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 5 | Token counter / invoice / margin charts (sub-elemen Fase 0) | auto | Fase 0 mencatat ketiganya sebagai bagian animasi dashboard/metering simulasi; di observasi live 23 Nov 2026 ketiganya tidak terkonfirmasi satu per satu — yang teramati hanya angka "Next charge" dan "Inference cost" yang berdetak (lihat baris 1) | tidak tercatat | TIDAK terverifikasi di observasi |
| 6 | Logo row (marquee vs statis) | auto | Research file menyebut komponen "logo marquee"; apakah logo bergerak atau statis tidak terverifikasi dari catatan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati baris logo dan catat apakah bergerak (marquee) atau statis |
| 7 | Stats band | scroll | Empat statistik tampil sebagai teks (99.99% uptime, 150+ countries, 135+ currencies, 40+ payment methods); animasi (counter vs statis) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah angka stats menghitung naik saat tampil |
| 8 | Chart/grafik lebar loading | load | Gambar chart/grafik lebar masih loading ("pending") dalam satu tampilan saat scroll; isinya tidak terverifikasi; observasi 23 Nov 2026 melaporkan semua section ter-render, tapi isi chart tidak dicatat secara spesifik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat penuh chart dan catat isinya |
| 9 | Hover state komponen | hover | Efek hover tidak tercatat; di observasi 23 Nov 2026 tidak ada hover state yang tertangkap ("Get Started" / link nav tanpa perubahan terlihat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap tombol, tautan, dan kartu fitur |
| 10 | Perilaku header saat scroll | scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: header fixed/menyusut/hilang saat scroll |
| 11 | Animasi scroll-triggered (reveal) | scroll | Section 01–05, pricing, testimonial, dan footer muncul sudah terbentuk penuh di tiap screenshot; tidak ada fade/slide yang tertangkap (reveal cepat di bawah cadence screenshot tidak bisa dikesampingkan) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (tidak ada reveal yang tertangkap) |
| 12 | Scramble/glitch teks | load | Tidak ada scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah ada teks scramble/glitch saat load |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di homepage. Hanya
navigasi (menu → halaman terkait; "Create account" / "Start building" → sign-up,
yang alurnya TIDAK tercatat dan berada di balik halaman akun — jangan dibangun).

## 10. RESPONSIF
Ukuran layar observasi TIDAK tercatat — perilaku tablet/mobile BELUM TERVERIFIKASI.
Jangan ditebak dari desktop. Fallback responsif dasar di replika adalah ASUMSI.

## 11. YANG TIDAK ADA
Tidak ada loader yang tercatat; tidak ada form di homepage yang tercatat; tidak ada
popup, modal, atau banner cookie yang tercatat; TIDAK ADA warna aksen; tidak ada
pagination/load more/infinite scroll, filter/sort/search, video player, audio, peta,
penampil 3D, embed sosial, pengalih bahasa, toggle gelap/terang, komentar, widget
chat, atau tombol "back to top" yang tercatat; tidak ada nama font yang dipublikasikan.

## 12. YANG BELUM PASTI
- Isi tiap halaman fitur (Usage Billing, Subscriptions, Merchant of Record, Seats,
  Credits, Benefits, Trials, Discounts, Cost Insights, Finance) — TIDAK tercatat.
  TIDAK dibangun; jangan dikarang.
- Isi 10 bab field guide (Billing as code, Events, Meters, Local-first, Identities,
  Guardrails, Simulations, Credits, Entitlements, Bring your own PSP) — TIDAK tercatat.
  TIDAK dibangun; jangan dikarang.
- Isi Docs, isi halaman Pricing terpisah, isi https://relayflowsystems.example — TIDAK tercatat.
- Isi testimoni lengkap, deskripsi kartu fitur, fitur/tombol/catatan kaki pricing,
  tautan footer individual, detail dashboard selain angka dan tabel yang tercatat,
  isi gambar chart yang masih loading — semuanya TIDAK tercatat.
- Penempatan headline "Built on top of RelayFlow Systems. Loved by developers.",
  "Trusted by thousands of teams.", "Ship the product, skip the billing." — BELUM
  TERVERIFIKASI.
- KONFLIK: menu header (research vs Fase 0), kolom footer (research vs Fase 0),
  tema "Gelap by design" (Fase 0) vs hero putih (research), teks "Built for scale"
  (dengan/tanpa "RelayFlow Systems's").
- Berat font persis, radius sudut, bayangan, lebar container, jarak antar-section,
  perilaku header saat scroll, efek hover, animasi scroll-triggered, perilaku logo
  row, animasi stats, layout tablet/mobile — BELUM TERVERIFIKASI.
- Dashboard di balik login TIDAK dibangun. Harga pricing adalah snapshot 22 Nov 2026.
- Logo/grafik berhak cipta: pakai pengganti paling mirip dan catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas
  (relayflow-systems/index.html, self-contained, inline CSS+JS).
- Halaman fitur, field guide, dan Docs: JANGAN dibangun di pass ini — isinya tidak
  tercatat; membangunnya berarti mengarang. Catat sebagai batasan di section 12
  spesifikasi dan di laporan verifikasi.
- Dashboard di balik login: JANGAN dibangun.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Desain flat hitam-putih: jangan tambah warna aksen apa pun.
- Gambar chart yang masih loading di observasi: pakai pengganti sederhana dan catat
  sebagai perbedaan.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section, halaman demi halaman. Buat laporan perbedaan dengan format:
No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang
diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak
kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah;
(2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo
"diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal,
styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-relayflow-systems-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-relayflow-systems-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-relayflow-systems-final.md` — file ini.
4. Replika hasil build: `relayflow-systems/index.html` (homepage saja).
