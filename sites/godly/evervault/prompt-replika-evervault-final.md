# PROMPT FINAL — REPLIKA 1:1 Northstack East (northstackeast.example)
# URL: https://northstackeast.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — payments infrastructure & data security / encryption)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (pengukuran live-DOM
# ala Emblematic/getdesign.md; BestSaaSWebDesigns, Nov 2026), BUKAN dari Northstack East
# dan BUKAN dari observasi visual. Green badge = perkiraan visual (no hex published).
# Spesifikasi lengkap: replika-evervault-spesifikasi.md. Laporan perbedaan:
# replika-evervault-laporan-beda.md. Replika hasil build:
# Northstack East/index.html (+ pricing.html, customers.html — kerangka).
# Entri galeri Godly mengkurasi positioning lama ("Effortless Encryption for Developers");
# replika ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), yang memimpin dengan payments.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Northstack East (https://northstackeast.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "The payments infrastructure that puts you back in control.
  Process payments, cut costs, and reduce risk by routing smarter and keeping your
  customers' data secure." tetap begitu. "What once took us over three months can now
  be launched in days." tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Token string terenkripsi yang terpotong ("…") tetap
  terpotong seperti tercatat — jangan dilengkapi.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Jangan tampilkan harga pihak ketiga yang bertentangan
  ($995/mo vs $395/mo) sebagai harga saat ini — TIDAK ADA harga terverifikasi di halaman
  /pricing; hanya "Usage-based pricing." yang tercatat.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah teks announcement
  karangan, tombol hero/CTA ("Get started", "Talk to sales"), baris sandbox
  ("Start free in the sandbox — no credit card required."), label payload
  ("Encrypted card payload — this is what your servers see"), atau deskripsi grid
  karangan — semua itu karangan/rekomendasi dari generation prompt format lama Tole,
  BUKAN teks situs asli. Jangan "memperbaiki" kontras headline gradien — tiru apa adanya.
- JANGAN UBAH MODEL INTERAKSI. Toggle demo aslinya empat opsi yang bisa diklik —
  jangan dibuat accordion; jangan karang isi tabel per toggle yang tidak tercatat.
  Newsletter footer aslinya form tampilan — jangan difungsikan/dikirim.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + Pricing +
  Customers (kerangka) tetap begitu; jangan jadikan satu halaman panjang, jangan tambah
  halaman Docs/Company/produk yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Teks "All systems normal" aslinya di tautan Status footer —
  tetap di sana. Quote Ramp tetap di section testimonial.
- JANGAN UBAH BERAT FONT. Headline aslinya medium (dilaporkan pihak ketiga: Roobert
  Medium) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Rotasi headline ("payments" / "encryption") harus
  berakhir menjadi teks normal yang bisa dibaca, sesuai keadaan akhir yang tercatat.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Mockup produk berhak cipta — bangun ulang
  dari teks terekam (tabel transaksi, token string) dan stand-in; kalau harus memakai
  pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
- KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, ikuti FASE 0 (observasi browser
  live, paling baru): subhead hero versi Fase 0; toggle demo "Fraud & risk", "Network
  tokens", "Smart routing", "3D Secure"; heading footer kolom keempat "LEGAL".

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Northstack East — https://northstackeast.example — Company profile / landing page (SaaS marketing/landing).
Infrastruktur pembayaran dan keamanan data (card collection, relays, network tokens,
3D Secure); dibangun dengan Framer (dilaporkan pihak ketiga).
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch, hanya 52 baris) + Fase 0 22 Nov 2026,
21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://northstackeast.example Nav: Products, Customers, Pricing, Docs,
Company; kanan "Log in" / "Get Started".
- Footer (empat kolom): PRODUCTS — Northstack East Payments, Network Tokens, Card Updater,
  3D Secure, Fraud, Relay, Cages, Merchant of Record; COMPANY — About, Careers, Blog,
  Press, Contact, Legal, Privacy, Terms, Security, DPA; RESOURCES — Docs, API Reference,
  Guides, Changelog, Status, Support, Community; LEGAL — Privacy Policy, Terms of
  Service, DPA, Security, Cookies. Tautan Status menampilkan "All systems normal".
- Login/paywall: "Log in" / "Get Started" mengarah ke halaman yang di-gate — dicatat saja, tidak dibangun.
- Konten STATIS + demo pembayaran interaktif di homepage + form newsletter di footer
  (tidak dikirim). Tidak ada video/audio/peta/3D di homepage. Bahasa Inggris saja.
  Tema ungu gelap/hitam; tanpa toggle gelap/terang.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Canvas near-black navy #040318 (pengukuran lain: #010314); panel violet gelap dengan
glow; violet primer #6633ee; permukaan sekunder dark teal-grey #17252a; teks utama
putih; headline gradien abu terang; badge "APPROVED" hijau (dideskripsikan, no hex
published — hijau sedang sebagai perkiraan visual). Violet satu-satunya aksen.

## 4. TIPOGRAFI
Headline: Roobert, dilaporkan pihak ketiga sebagai "Roobert Medium" (weight 500).
Body: Inter (dilaporkan pihak ketiga). Code/token: monospace (nama font mono tidak
dilaporkan — jangan karang). Headline besar, gradien abu terang, rata tengah di hero.
Panel large-radius; nav berbentuk pill.

## 5. LAYOUT UMUM
Centred single column, vertical rhythm lega. Hero rata tengah dengan panel gradien
besar membulat naik dari bawah hero, glowing violet. Artefak produk nyata (tabel
transaksi, string payload terenkripsi, form kartu, code snippet) sebagai pengganti
gambar marketing.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Announcement bar (teks tidak tercatat) → Header/nav pill → Hero (headline + subhead +
demo toggle/tabel) → Product line ("payments" + "Compliance") →
"Modular components for modern payments" (grid) →
"A better model for securing card data" (payload + code + badge) →
"Built for developers" → Testimonial (dua quote Ramp) →
"See how teams use Northstack East" (tiga kartu) →
"Explore more ways to use Northstack East" (tiga tile) →
Closing CTA "Build your optimal payment setup" → Footer (newsletter + 4 kolom + copyright).

## 7. PER SECTION (teks verbatim)
### Announcement bar
Thin bar dengan pill violet kecil "New". TEKS PENGUMUMAN PERSIS TIDAK TERCATAT (penanda, jangan dikarang).

### Header
Kiri: wordmark Northstack East. Tengah: Products, Customers, Pricing, Docs, Company.
Kanan: "Log in" + "Get Started". Nav pill-shaped, floating, gelap, hairline border
(dilaporkan pihak ketiga). Isi dropdown TIDAK tercatat.

### Hero
Headline: "Take control of your payments" — dengan "encryption" sebagai state headline
kedua yang berotasi/bergantian (dua state tercatat; rotasi vs statis tidak terverifikasi).
Subhead (Fase 0): "The payments infrastructure that puts you back in control. Process
payments, cut costs, and reduce risk by routing smarter and keeping your customers' data secure."
(KONFLIK: Tole mencatat subhead lain — "Collect, store, and forward card data without
exposing raw data to your infrastructure, cutting PCI requirements by up to 95%." —
build mengikuti Fase 0; lihat §12.)
Demo pembayaran: panel toggle di samping tabel transaksi.
- Toggle (Fase 0): "Fraud & risk", "Network tokens", "Smart routing", "3D Secure".
  (KONFLIK: Tole mencatat "Encryption", "Relay", "BIN Lookup", "3D Secure" — build mengikuti Fase 0.)
- Tabel: card ID + processor tag + badge hijau "APPROVED", diakhiri total volume dan
  acceptance rate hijau. NILAI BARIS, TOTAL VOLUME, DAN ANGKA ACCEPTANCE RATE TIDAK
  TERCATAT (penanda; isi per toggle tidak tercatat).
- TIDAK ADA tombol hero yang tercatat — jangan ditambah.

### Product line
"payments" — "Products to increase acceptance rates and reduce chargebacks across every stage of the card payment lifecycle."
"Compliance" — "Card encryption shrinks your PCI scope. These tools cover your remaining PCI requirements."

### Modular components for modern payments
"Start with a single capability or combine multiple. Each product is PSP-agnostic, so your logic works consistently across providers without being tied to any single one."
Grid tiga kolom; nama item yang tercatat: "Card Collection", "Functions", "ASV Scans",
"Relays", "Network Tokens", "3D Secure". DESKRIPSI tiap item TIDAK TERCATAT (penanda;
deskripsi di generation prompt lama Tole adalah karangan — jangan dipakai).

### A better model for securing card data
Visual encrypted payload: string token panjang, terpotong seperti tercatat, diawali
"oe44kqinic85uzpg00sbcd7vmzyy3tvpbgrr4lvyijndc9c38rfnoi4r169b5yy0cyhxqysg076aqqbjlm5ttmd2k5b9nufvhn2qrpz93d4yv2tjbaepa6visu1uanuxzfq4bw9dp07si4fybq9xzkb0izxpm90t2te3ro2oaogmu1vfkgu6z14kw3tz4egcnckd9s…" — jangan dilengkapi.
Di sampingnya server/function code snippet (isi tidak tercatat verbatim — penanda).
Badge sertifikasi (third-party reported, set persis tidak terverifikasi): PCI DSS 4.0.1
Level One, SOC 2 Type II, CSA STAR, EMVCo 3D Secure, GDPR, HIPAA.

### Built for developers
"Easy to integrate and operate at scale". Code sample (encrypt call) — isi TIDAK TERCATAT verbatim (penanda).

### Testimonial
"What once took us over three months can now be launched in days. Northstack East has been a tremendous enabler of our ability to ship and iterate quickly." — Kevin McHale, VP of Infrastructure, Ramp.
"At Ramp we hire strong, self-sufficient engineers. Northstack East gives them the developer experience to ship and debug independently, without wasting time on support calls." — Eli Block, Principal Engineer at Ramp.
(Apakah keduanya tampil di homepage yang sama tidak terverifikasi — lihat §12.)

### See how teams use Northstack East
Tiga kartu case-study. JUDUL dan ISI TIDAK TERCATAT (penanda; judul tile explore yang
dipakai generation prompt lama sebagai judul kartu adalah karangan — jangan dipakai).

### Explore more ways to use Northstack East
Tiga tile tinggi: "Embedded finance", "Wallet recovery", "Sensitive data" — masing-masing
dengan mockup phone/wallet/code dan tombol panah lingkaran violet. Deskripsi tiap tile
TIDAK tercatat (penanda).

### Closing CTA
"Build your optimal payment setup" — "You define the strategy. We provide the infrastructure to power it."
Tombol CTA TIDAK TERCATAT (jangan ditambah; tombol + baris sandbox di generation prompt lama adalah karangan).

### Footer
Newsletter: "Subscribe to our newsletter" — "Sign up to get access to the latest product insights." — input email + subscribe. Form TAMPILAN SAJA, tidak dikirim/difungsikan.
Empat kolom: PRODUCTS / COMPANY / RESOURCES / LEGAL (tautan seperti di §2).
"© 2026 Northstack East Inc. All rights reserved."

### /pricing
H1 "Pricing" — paragraf pertama "Usage-based pricing." Isi selebihnya TIDAK TERCATAT.
TIDAK ADA harga terverifikasi — harga pihak ketiga bertentangan ($995/mo vs $395/mo)
dan TIDAK ditampilkan.

### /customers
H1 "Customers" — paragraf pertama "Companies using Northstack East to take control of their payments stack."
Isi selebihnya TIDAK TERCATAT.

## 8. KOMPONEN & INTERAKSI
- Pill navigation (floating, gelap, hairline border).
- Toggle panel + tabel transaksi: empat opsi (Fase 0); toggle mengubah state aktif;
  isi tabel per toggle TIDAK tercatat — jangan dikarang. Implementasi sebagai tab asli
  (role="tablist"/role="tab", arrow-key, focus terlihat).
- Product grid: baris ikon tiga kolom; deskripsi tidak tercatat.
- Certification badge row: badge teks kecil.
- Code snippets: server/function (isi tidak tercatat).
- Explore tiles: mockup + tombol panah lingkaran violet; target tautan tidak tercatat.
- Newsletter form: input email + subscribe; tampilan saja, tidak berfungsi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 4 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Live transaction feed di dashboard hero | auto, kontinu | Baris transaksi baru masuk dari atas (mis. EV:5DQ6:RCWRX95L $1,408.26, lalu EV:52QH $1,806.56), mendorong semua baris lama turun satu tempat; "TOTAL VOLUME" naik ($52,915.77 → $57,197.66 dalam ~6 detik → $60,960.51 → $70,287.60 → $73,055.10) dan "ACCEPTANCE RATE" berdetak 94.2% → 94.3%; baris menunjukkan token EV:, tag 3DS, processor (Stripe/Braintree), APPROVED, dan jumlah; baris baru kira-kira tiap beberapa detik | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 2 | Tooltip toggle "Toggle BIN Lookup" | klik | Klik "Toggle BIN Lookup" → tooltip muncul di samping toggle: "Retrieve card metadata and verify the card before processing."; perubahan state toggle sendiri tidak jelas terlihat di screenshot | tidak tercatat | Terverifikasi — tooltip saja (sumber: observasi live batch 9, 23 Nov 2026) |
| 3 | Mega-menu Products | hover/klik | Hover/klik "Products" di nav atas → panel gelap besar tiga kolom terbuka di bawah nav (CORE: Browser Tokens, Functions, Relay; COMPLIANCE: ASV Scans, PCI DSS compliance; CARDS: 3D Secure, Apple and Google Pay, Card Account Updater, Card Collection and Display, Card Insights and Verification, Retry Signals, Pre-Chargeback Alerts, Network Tokens), halaman di belakang meredup | tidak tercatat | Terverifikasi (sumber: observasi live batch 9, 23 Nov 2026) |
| 4 | Toggle demo ganti isi tabel transaksi | klik | Klik opsi "Fraud & risk" / "Network tokens" / "Smart routing" / "3D Secure" mengganti fitur yang ditampilkan; isi tabel per toggle tidak tercatat — live batch 9 hanya menguji toggle "Toggle BIN Lookup" (tooltip muncul) dan tidak mengonfirmasi apakah isi tabel berubah per toggle | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap toggle dan amati apakah isi tabel berubah per toggle, dan catat isi per toggle |
| 5 | Fade pendek saat ganti isi tabel | klik | Isi tabel bertransisi fade pendek saat toggle diganti | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Encrypted-payload string mengetik sendiri saat scroll | scroll | String payload terenkripsi mengetik sendiri saat scroll ke viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Panel gradien violet glow + drift sangat pelan | auto | Panel gradien hero berpendar dan bergerak sangat pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Section fade/rise saat scroll | scroll | Section memudar dan naik saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 9 | Elemen video/audio/peta/3D | auto | Tidak ada video, audio, peta, atau 3D di homepage | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; didukung batch 9 — tidak ada elemen video/canvas di page text) |
| 10 | Rotasi headline "payments" / "encryption" | auto | Dua state headline tercatat ("Take control of your payments" / "encryption"); apakah kata berganti otomatis (rotasi) atau dua headline statis tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati headline hero beberapa detik, catat apakah kata berganti dan jedanya |
| 11 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 12 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 13 | Baris logo pelanggan ("Trusted by") | load | Logo "Trusted by" (Trawler, EMVCo, Aicpa Soc 2, dsb.) sebaris; "Trawler" terpotong di tepi kiri, mengisyaratkan marquee, tapi posisi logo identik di screenshot selisih 5 detik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati posisi logo lebih dari 5 detik dan catat apakah baris bergeser (marquee) |
| 14 | String karakter terenkripsi bergerak | scroll | String acak panjang membentang di page di belakang kartu ungu terenkripsi (EV:QKTC:XX3AMU87FW, JOHN SMITH, 11/28, VISA); gerakan string tidak bisa dikonfirmasi dari screenshot diam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati string saat scroll dan saat diam, catat apakah string bergeser atau mengetik |
| 15 | Scroll reveal section | scroll | Section "Modular components for modern payments" dan "A better model for securing card data" muncul utuh; tidak ada fade/slide yang tertangkap di tengah jalan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll pelan dan amati apakah section fade/slide masuk viewport |

- String payload: aria-hidden dengan padanan teks (padanan itu rekomendasi audit, ditandai sebagai padanan, bukan teks situs).
- State empty/loading/error/hover sistematis TIDAK tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu → halaman
terkait; "Log in"/"Get Started" → halaman yang di-gate (tidak dimasuki). Form newsletter:
tampilan saja, TIDAK dikirim.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Laporan pihak ketiga (tidak terverifikasi): 390px halaman 10,704px (desktop
7,151px), toggle + tabel menumpuk full-width, tiga kolom jadi satu list, footer satu kolom.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero yang tercatat; tidak ada tombol di closing CTA yang tercatat;
tidak ada harga di homepage dan tidak ada harga terverifikasi di /pricing; tidak ada
video, audio, peta, penampil 3D, atau embed di homepage; tidak ada pengalih bahasa;
tidak ada toggle gelap/terang; tidak ada popup, modal, atau banner cookie; tidak ada
kolom pencarian, keranjang, atau checkout; tidak ada pemutar video/audio. Aplikasi di
balik login tidak dibangun. Karangan generation prompt lama Tole (teks announcement,
tombol hero/CTA, baris sandbox, label payload, deskripsi grid, judul case-study) SENGAJA
tidak diterapkan — aturan Moy melarang menambah/mengubah.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Fase 0 vs Tole (lihat §7) — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK TOGGLE DEMO: Fase 0 ("Fraud & risk", "Network tokens", "Smart routing", "3D Secure") vs Tole ("Encryption", "Relay", "BIN Lookup", "3D Secure") — build mengikuti Fase 0.
- KONFLIK HEADING FOOTER kolom keempat: Fase 0 "LEGAL" vs Tole "Legal & Compliance" — build mengikuti Fase 0.
- Teks announcement bar persis; isi dropdown nav; perilaku header saat scroll — tidak tercatat.
- Nilai baris tabel transaksi (card ID, processor tag, total volume, angka acceptance rate); isi tabel per toggle — tidak tercatat.
- Deskripsi tiap item product grid + jumlah total item grid — tidak tercatat.
- Isi code snippet (server/function) dan payments logo; isi code sample "Built for developers" — tidak tercatat verbatim.
- Set persis badge sertifikasi di homepage — third-party reported, tidak terverifikasi.
- Apakah kedua quote Ramp tampil di homepage yang sama / posisi yang sama — tidak terverifikasi.
- Judul dan isi tiga kartu case-study; deskripsi tiga tile explore; target tautan tombol panah — tidak tercatat.
- Tombol di closing CTA — tidak tercatat.
- Isi /pricing selain H1 + paragraf pertama (harga pihak ketiga bertentangan, tidak terverifikasi); isi /customers selain H1 + paragraf pertama — tidak tercatat.
- Isi halaman Docs, Company, dan halaman produk — tidak tercatat; tidak dibangun pada pass ini.
- Rotasi headline "encryption": animasi transien vs dua headline statis — tidak terverifikasi.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Tinggi halaman 7,151px desktop / 10,704px mobile — third-party reported.
- Semua hex dan nama font — third-party reported, bukan dari Northstack East.
- Godly-vs-live: Godly mengkurasi positioning lama "Effortless Encryption for Developers"; live site 22 Nov 2026 memimpin dengan payments; replika mengikuti live site.
- Judul halaman (title tag) — tidak tercatat. Layout tablet/mobile — belum terverifikasi. Halaman di balik login — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai mockup dari teks terekam dan stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (Northstack East/index.html).
- Halaman Pricing dan Customers: bangun sebagai kerangka dengan header/footer yang sama
  dan penanda "[Content … not recorded…]" — jangan dikarang isinya; JANGAN tampilkan harga.
- Halaman Docs/Company/produk: TIDAK dibangun pada pass ini (isi tidak tercatat); tautan
  nav ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman login/signup: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai mockup yang dibangun ulang dari teks terekam dan stand-in gradien,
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
1. `replika-evervault-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-evervault-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-evervault-final.md` — file ini.
4. Replika hasil build: `Northstack East/index.html`, `Northstack East/pricing.html`,
   `Northstack East/customers.html`.
