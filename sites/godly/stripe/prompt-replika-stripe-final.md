# PROMPT FINAL — REPLIKA 1:1 Stripe (harborvaultnine.example)
# URL: https://harborvaultnine.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — infrastruktur finansial)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (independent design-system
# analyses of harborvaultnine.example), BUKAN dari Stripe dan BUKAN dari observasi visual.
# Spesifikasi lengkap: replika-stripe-spesifikasi.md. Laporan perbedaan:
# replika-stripe-laporan-beda.md. Replika hasil build:
# stripe/index.html (+ pricing.html, payments.html).
# CATATAN OVERLAP: ini situs marketing harborvaultnine.example — BERBEDA dengan layar Dashboard Radar di
# mobbin/11-stripe. Bukan duplikat; konten dashboard TIDAK dicampur ke build ini.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Stripe (https://harborvaultnine.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Financial infrastructure to grow your revenue." tetap begitu.
  "160, countries, 11K+, locations globally" tetap begitu (termasuk koma setelah "160,").
  "With Stripe, we have a global technology partner to help our customers—from Canadian yoga
  studios to…" tetap TERPOTONG seperti tercatat di Fase 0 — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation quote Mindbody dan banner "OpenRouter is now
  part of Stripe…" dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Global GDP running on Stripe: 1.75393241%" jangan
  dibulatkan. "$1.9T" jangan jadi "$1.900.000.000.000". "99.999%" jangan jadi "99.99%".
  "500M+ API requests per day" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero
  ("Start now" / "Contact sales" tidak terverifikasi) — meskipun audit format lama
  merekomendasikannya. Jangan tambah demo payment-link di hero dan jangan tambah pricing
  strip di homepage. Jangan tambah teks quote Jobber/Substack/Lightspeed — hanya
  atribusinya yang tercatat di Fase 0.
- JANGAN UBAH MODEL INTERAKSI. Kartu pelanggan aslinya ditampilkan statis (perilaku
  accordion tidak terverifikasi) — jangan dibuat accordion yang berfungsi bila perilakunya
  tidak terverifikasi. Angka statistik ditampilkan statis (count-up tidak terverifikasi).
  Cookie banner hanya tampilan — jangan tambah perilaku dismiss yang tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + /pricing +
  /payments tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman
  produk/solusi lain yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Footnote legal tetap di footer. Counter GDP tetap di hero.
- JANGAN UBAH BERAT FONT. Display headline aslinya weight 300 (dilaporkan pihak ketiga) —
  jangan dibuat extra-bold, dan JANGAN naikkan ke 400 seperti rekomendasi audit format lama.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat di situs ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto pelanggan dan imagery parallelogram berhak
  cipta — pakai stand-in gradien dengan motif parallelogram; kalau harus memakai pengganti,
  catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
- KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, ikuti FASE 0 (observasi browser
  live, paling baru): banner OpenRouter (bukan Sessions 2027), quote Mindbody terpotong,
  quote Jobber/Substack/Lightspeed hanya atribusi.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Stripe — https://harborvaultnine.example — Company profile / landing page (infrastruktur finansial).
Dashboard Stripe ada di balik login, bukan bagian dari landing publik.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://harborvaultnine.example Header: Products, Solutions, Developers,
Resources, Pricing, "Sign in". Footer 7 kolom: Products and pricing, Solutions,
Developers, Integrations and custom solutions, Resources, Company, Support — daftar
tautan lengkap ada di spesifikasi §2. Pemilih negara/bahasa "United States (English)"
di footer. "Sign in" di header dan footer, plus sign-in Dashboard — tidak dimasuki.
Konten STATIS + data live/dinamis (counter GDP hero + statistik — semuanya SNAPSHOT
22 Nov 2026). Tidak ada video/audio/peta/3D di homepage. Bahasa Inggris saja.
Tema TERANG; tanpa toggle gelap/terang. Banner cookie (Accept all / Reject all) dan
banner pengumuman hadir.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Canvas putih (perkiraan visual); ink deep navy #0a2540 / #061b31 (third-party reported);
aksen violet #635bff / #533afd (third-party reported); ruby #ea2261, magenta #f96bee
(third-party reported); gradient mesh hero: violet, biru, pink, ruby/magenta, oranye
(hex biru/pink/oranye tidak dilaporkan — perkiraan visual); permukaan kartu pale
blue-grey (perkiraan visual); footer dark indigo (perkiraan visual).

## 4. TIPOGRAFI
Satu keluarga custom variable font, dilaporkan pihak ketiga sebagai "Söhne" (sohne-var),
dengan stylistic set "ss01" dan tabular numerals — nama font TIDAK dinyatakan di halaman
live, jadi third-party reported. Display headline weight 300 (dilaporkan pihak ketiga),
ukuran besar, tracking negatif ketat. Body 15–16px. Monospace untuk kode/label teknis
(nama font tidak tercatat). Sentence case; micro-label uppercase tidak dipakai.
Fallback bila Söhne tidak tersedia: Inter (rekomendasi format lama, hanya fallback sistem).

## 5. LAYOUT UMUM
Single column terpusat, vertical rhythm lega. Hero dengan gradient mesh diagonal +
kartu dashboard/payment UI mengambang (mockup UI produk) dengan soft blue-tinted
multi-layer shadows. Kartu pelanggan image-led dengan pola "Products used" berulang.
Satu keluarga tipe, satu warna aksen, satu resep bayangan, satu bahasa radius.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Announcement banner (OpenRouter) → Header/nav → Hero (H1 + subhead + counter GDP +
gradient mesh + kartu dashboard) → Solutions intro → Stats band ("The backbone of
global commerce") → Customer stories ("Powering businesses of all sizes.") → Services
("Realize value faster with dedicated experts") → Platform benefits → Testimonials →
Developer infrastructure ("Reliable, extensible infrastructure for every stack.") →
Annual letter → Publications ("Book of the week") → Footer (7 kolom + footnote legal)
→ Cookie banner ("Accept all" / "Reject all").
/pricing: H1 "Pricing built for businesses of all sizes" + paragraf pertama (Standard).
/payments: H1 "Unified, global payments to grow your revenue" + paragraf pertama.

## 7. PER SECTION (teks verbatim)
### Announcement banner
"OpenRouter is now part of Stripe…" — teks lengkap TERPOTONG di ekstraksi Fase 0;
jangan dilengkapi. KONFLIK: Tole mencatat banner "See what's next for global commerce
at Sessions 2027." + "Register now" — build mengikuti Fase 0.

### Header
Kiri: logo stripe. Tengah: Products, Solutions, Developers, Resources, Pricing.
Kanan: "Sign in". Isi mega-menu TIDAK tercatat (nav tampil tanpa dropdown).
Label "Contact sales" / "Start now" TIDAK terverifikasi sebagai label nav — jangan dibangun.

### Hero
H1: "Financial infrastructure to grow your revenue."
Subhead: "Accept payments, handle business banking, and implement custom revenue models—from your first transaction to your billionth."
Counter (SNAPSHOT 22 Nov 2026): "Global GDP running on Stripe: 1.75393241%"
Visual: gradient mesh + floating dashboard cards (stand-in; isi kartu tidak tercatat).
TIDAK ADA tombol CTA hero yang terverifikasi — jangan ditambahkan.

### Solutions intro
"Flexible solutions for every business model."
"Grow your business with a comprehensive set of payments and financial tools—designed to work individually or together."
Isi kartu/solusi di bawah intro TIDAK tercatat (penanda).

### Stats band — "The backbone of global commerce" (SNAPSHOT 22 Nov 2026)
"135+ currencies and payment methods supported" / "$1.9T in payments volume processed
in 2025" / "99.999% historical uptime for Stripe services" / "200M+ active subscriptions
managed on Stripe Billing".

### Customer stories — "Powering businesses of all sizes."
"Run your business on a reliable platform that adapts to your needs."
- Hertz: "160, countries, 11K+, locations globally" — "Payments, Terminal, Connect, Radar, and Stripe Sigma"
- URBN: "5+ consumer brands in retailer portfolio", "700+ store locations" — "Payments, Terminal, Connect, Stripe Sigma, Radar, and Link"
- Instacart: "600K+ shoppers", "1.8K retail partners across nearly 100K stores" — "Payments, Connect, Data Pipeline, and Issuing"
- Le Monde: "100% of digital and print payments powered by Stripe", "Less than 3 months to implement and go live" — "Payments, Stripe Sigma, and Radar"

### Services — "Realize value faster with dedicated experts"
"Professional services. Get tailored guidance from Stripe on implementation, complex integrations, or major migrations."
"Stripe-certified experts. Work with a Stripe consulting partner that can integrate and deploy Stripe solutions on your behalf."
"Support plans. Receive ongoing assistance and day-to-day support for technical questions with tiered plans based on your needs."

### Platform benefits
"Get to market faster. Launch and scale payments products with lower operational overhead using embedded components and no-code tools."
"Grow new lines of revenue. Monetize platform transactions—including payments, card interchange, and financing fees."
"Manage platform risk. Stay ahead of global regulations with tools for compliance, credit risk, fraud prevention, and account security."

### Testimonials (mengikuti Fase 0)
- Mindbody — quote TERPOTONG: "With Stripe, we have a global technology partner to help our customers—from Canadian yoga studios to…" — Kurtis Moyer, Lead Product Manager of Payments, Mindbody. Tautan "Read the story".
- Jobber — hanya atribusi: Laura Collinson, Director of Fintech, Jobber. Teks quote TIDAK dibangun.
- Substack — hanya atribusi: Seth McMillan, Engineering Manager, Substack. Teks quote TIDAK dibangun.
- Lightspeed — hanya atribusi: Dax Dasilva, Founder and CEO, Lightspeed. Teks quote TIDAK dibangun.
KONFLIK: Tole mencatat keempat quote lengkap — tidak dipakai di build (Fase 0 menang); teks lengkap versi Tole ada di §12 spesifikasi.

### Developer infrastructure — "Reliable, extensible infrastructure for every stack."
"Adapt Stripe to your business needs with flexible integration options."
"Connect to existing systems. Orchestrate payments across multiple processors, build custom workflows, and connect to third parties using APIs, partner apps, or prebuilt integrations."
"Scale with confidence. Handle thousands of transactions per second with consistent speed and reliability, even during peak traffic periods." — "500M+ API requests per day", "10K+ API requests per second", "150K+ transactions per minute".
"Choose an integration path. With AI-powered support, rich documentation, and built-in debugging tools, you can quickly get started with the best option for your business."
- "Don’t code? Set up billing, take in-person payments, or share a payment link—right from the Stripe Dashboard, no code required."
- "Use a pre-integrated platform. Browse our directory of platforms that integrate Stripe with website-building tools."
- "Build your own integration. Use our SDKs, APIs, MCP server, and AI developer tools to build and maintain your own integration with Stripe."

### Annual letter
"Businesses on Stripe generated $1.9T in 2025. Our annual letter explores the trends defining the internet economy—including steeper growth for newer businesses, faster international expansion, stablecoin progress, agentic commerce, and more." — "Read the letter".

### Publications
"Book of the week — Entrepreneurship starts with ideas. For more ideas on economic progress and technological advancement, see our in-house publications"

### Footer
7 kolom (Products and pricing, Solutions, Developers, Integrations and custom solutions,
Resources, Company, Support) — daftar tautan lengkap di spesifikasi §2. Pemilih
"United States (English)". "Sign in" di footer. Footnote legal:
"Stripe Treasury includes various distinct Stripe products. See applicable product terms. Stripe is not a bank. Checking accounts are provided exclusively by Fifth Third Bank, National Association, Member FDIC. Deposits are insured through Fifth Third Bank."
Baris copyright TIDAK tercatat (jangan dibuat). Posisi logo di footer TIDAK tercatat.

### Cookie banner
Tombol: "Accept all" / "Reject all". Teks isi banner TIDAK tercatat (penanda).
Perilaku TIDAK terverifikasi — tombol hanya tampilan.

### /pricing
H1: "Pricing built for businesses of all sizes"
Paragraf pertama (Standard): "Access a complete payments platform with simple, pay-as-you-go pricing. No setup fees, monthly fees, or hidden fees."
Sisa isi TIDAK tercatat (penanda).

### /payments
H1: "Unified, global payments to grow your revenue"
Paragraf pertama: "Accept payments online, in person, and around the world with a payments solution built for any business—from scaling startups to global enterprises."
Sisa isi TIDAK tercatat (penanda).

## 8. KOMPONEN & INTERAKSI
- Announcement banner; header/nav (tanpa dropdown berfungsi); hero gradient mesh statis +
  floating dashboard cards (stand-in) + counter GDP statis (snapshot); stat band statis;
  customer cards statis (semua isi tampil sekaligus); services cards; benefit rows;
  testimonial cards (headshot bulat 48px); integration-path cards; editorial cards;
  footer 7 kolom; cookie banner (tampilan saja).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ribbon gradien hero mengalir | auto | Ribbon multi-warna (oranye/pink/ungu/biru) menyapu diagonal di kanan hero, terus mengalir dan berubah bentuk; batas band warna berbeda di setiap observasi yang berselang beberapa detik | Kontinu, lambat; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Floating dashboard cards parallax lembut saat scroll | scroll | Kartu dashboard melayang dengan parallax lembut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Stat band count-up saat scroll | scroll | Angka statistik diklaim menghitung naik saat masuk viewport; observasi live: angka sudah pada nilai akhir saat scroll-in, tidak ada count-up yang terlihat; ditampilkan statis di replika | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | Counter hero "Global GDP running on Stripe" live | waktu | Counter naik terus secara live: 1.75412611% → 1.75412615% → 1.75412622% selama ~10–15 detik; nilai snapshot 22 Nov 2026 (1.75393241%) sudah kedaluwarsa | Kontinu; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Customer-story accordion (Hertz / URBN / BMW) | klik | Klik kartu cerita: gambar swap (mobil Hertz kuning → etalase butik URBN) dan panel yang diperluas menampilkan statistik ("5+ consumer brands / 700+ store locations"); panel sebelumnya collapse | Selesai dalam ~1 detik; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Testimonial cards fade-in halus | scroll | Kartu testimonial memudar masuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Section reveal saat scroll | scroll | Section muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Mega-menu nav | klik | Nav sticky dengan mega-menu; perilaku tidak terverifikasi penuh di text fetch | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Efek teks scramble/glitch | auto | Tidak ada efek scramble/glitch yang tercatat di situs ini | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Elemen video/audio/peta/3D | auto | Tidak ada video/audio/peta/3D di homepage; video customer-story hanya ditautkan | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 12 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 13 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header sticky/fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 14 | Customer logo marquee | auto | Baris logo (OpenAI, amazon, NVIDIA, Ford, coinbase, Google, shopify, MetLife, dll., masing-masing diduplikasi di DOM) bergerak ke kiri; logo keluar kiri dan masuk dari kanan; kira-kira satu slot logo per ~6 detik | Kontinu; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 15 | Solutions dialog (modal) | klik | Klik "Enable any billing model" (dan sejenisnya): modal putih besar muncul di atas halaman yang dimmed/blurred, berisi panel produk (Invoice, Pay as you go) dan bar chart | Sepenuhnya terbentuk dalam ~1 detik; easing tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Carousel "What's happening" (8 item) | klik | Carousel 8 item dengan tombol Next/Previous; perilaku transisi belum dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik Next/Previous dan amati transisi antar item |

- Filter/sort/pencarian, pagination, load more: tidak ada yang tercatat di homepage.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu → halaman
terkait; "Sign in" → login yang di-gate (tidak dimasuki); "Read the letter" / "Read the
story" → halaman terkait (isi tujuan tidak tercatat; href "#").

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Aset hero mobile "sessions-2027-homepage-bg-mobile.png" disebut di text fetch
tetapi render-nya tidak terverifikasi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA hero yang terverifikasi; tidak ada video, audio, peta, penampil 3D,
atau embed di homepage; tidak ada kolom pencarian, keranjang, checkout, popup, modal,
newsletter, atau form di homepage; tidak ada toggle gelap/terang (tema terang); dashboard
di balik login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK BANNER: Tole (Sessions 2027 + "Register now") vs Fase 0 (OpenRouter) — build
  mengikuti Fase 0; teks lengkap banner OpenRouter tidak tercatat.
- KONFLIK QUOTE: Mindbody lengkap (Tole) vs terpotong (Fase 0); Jobber/Substack/Lightspeed
  lengkap (Tole) vs hanya atribusi (Fase 0) — build mengikuti Fase 0.
- Isi dropdown/mega-menu header, label nav "Contact sales"/"Start now", tombol CTA hero,
  perilaku header saat scroll, judul section (benefits, testimonials, annual letter,
  publications), isi kartu solutions, isi grafik benefit, model angka (count-up/odometer),
  perilaku customer cards, animasi mesh, perilaku hover/scroll, teks isi + posisi cookie
  banner, keberadaan banner di /pricing dan /payments, sisa isi /pricing dan /payments,
  baris copyright, posisi logo footer, title tag, loader — TIDAK tercatat.
- Layout tablet/mobile belum terverifikasi. Dashboard di balik login tidak teramati.
- Semua hex dan nama font third-party reported. Foto berhak cipta diganti stand-in.
- OVERLAP: mobbin/11-stripe adalah layar Dashboard Radar, bukan situs marketing ini.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (stripe/index.html).
- Halaman /pricing dan /payments: header/footer yang sama + H1 + paragraf pertama yang
  tercatat + penanda "[…not recorded…]" — jangan dikarang isinya.
- Halaman lain (produk, solusi, developer, dsb.): TIDAK dibangun pada pass ini (isi tidak
  tercatat); tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman login/Dashboard: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien dengan motif parallelogram dan panel mockup
  berlabel, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-stripe-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-stripe-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-stripe-final.md` — file ini.
4. Replika hasil build: `stripe/index.html`, `stripe/pricing.html`, `stripe/payments.html`.
