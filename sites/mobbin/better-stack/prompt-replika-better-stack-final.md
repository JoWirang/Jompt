# PROMPT FINAL — REPLIKA 1:1 OrbitConsole Collective (orbitconsolecollective.example)
# URL layar Mobbin: https://orbitconsolecollective.example
# URL live: https://orbitconsolecollective.example
# JENIS SITUS: Company profile / landing page (SaaS product/home page — observability / uptime monitoring & incident management)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin 1440×900)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan OrbitConsole Collective.
# Spesifikasi lengkap: replika-better-stack-spesifikasi.md. Laporan perbedaan:
# replika-better-stack-laporan-beda.md. Replika hasil build: better-stack/index.html
# (satu layar desktop 1440×900).
# PENTING — KONFLIK SUMBER: catatan Tole (text fetch live site) menggambarkan homepage
# yang SAMA SEKALI BERBEDA dari capture Mobbin Fase 0. Prompt final ini mengikuti FASE 0;
# isi versi Tole dicatat di bawah HANYA sebagai konflik yang tidak dibangun, bukan
# sebagai bahan build.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang SATU LAYAR
desktop 1440×900 OrbitConsole Collective (https://orbitconsolecollective.example)
agar SAMA PERSIS 1:1 dengan capture-nya — tampilan, teks, angka, warna, layout,
komponen, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Peace of mind for your digital operations" tetap begitu.
  "TRUSTED BY 200,000+ TEAMS" tetap huruf kapital semua. "Response time 00:00:06.42"
  dan "Avg Response 00:00:05.58" tetap begitu — jangan dibulatkan, jangan diubah formatnya.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. (Di layar Fase 0 tidak ada typo yang teramati; typo
  "alered" hanya ada di versi Tole yang TIDAK dibangun — jangan bawa ke build.)
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "200,000+" jangan jadi "200.000+". "00:00:06.42"
  jangan jadi "00:00:06.4".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah footer, penanda harga,
  marquee "Replaces", kartu tweet, atau product strip — semua itu hanya ada di versi
  Tole yang konflik (lihat §12) atau di rekomendasi audit format lama, BUKAN di capture
  Fase 0. Jangan "memperbaiki" apa pun dari versi Tole (mis. typo tweet "alered").
- JANGAN UBAH MODEL INTERAKSI. Daftar "Monitoring" aslinya tujuh item tampil sekaligus —
  jangan dibuat accordion. Dashboard aslinya screenshot statis — jangan dibuat dashboard
  interaktif yang bisa diklik. Jangan tambah animasi (logo berputar, marquee berjalan,
  count-up, fade-in) yang disyaratkan generation prompt lama Tole — itu bukan hasil
  observasi Fase 0.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar 1440×900 tetap satu layar; jangan jadikan
  homepage panjang, jangan tambah halaman Docs/Pricing/Status/Log in (isinya tidak
  tercatat).
- JANGAN PINDAH ELEMEN. "Response time 00:00:06.42" dan "Avg Response 00:00:05.58"
  aslinya di dalam screenshot dashboard — tetap di dalam panel dashboard, bukan di hero.
- JANGAN UBAH BERAT FONT. Headline serif aslinya tampil tebal sedang — jangan dibuat
  extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati di layar ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Screenshot dashboard produk berhak cipta —
  bangun ulang panelnya dari teks terekam; logo trust dirender sebagai wordmark teks;
  kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
OrbitConsole Collective — https://orbitconsolecollective.example — layar Mobbin
https://orbitconsolecollective.example
Company profile / landing page (SaaS product/home page — observability / uptime
monitoring & incident management). Aplikasi/dashboard OrbitConsole Collective ada di balik login,
bukan bagian dari halaman publik ini.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch) + Fase 0 22 Nov 2026, 21:20–21:22 WIB
(browser, capture Mobbin 1440×900). Target replika: SATU layar desktop 1440×900.

## 2. PETA SITUS
SATU LAYAR yang teramati (hero + screenshot dashboard). Apakah halaman aslinya satu
halaman panjang atau banyak halaman TIDAK dapat ditentukan dari satu capture 1440×900.
Nav: logo "OrbitConsole Collective"; "Docs", "Pricing", "Status"; "[Log in]", "Get started".
URL tiap tautan nav TIDAK tercatat. "Log in" mengarah ke aplikasi yang di-gate — dicatat
saja, tidak dibangun.
Konten STATIS seperti teramati di capture. Angka "Response time 00:00:06.42" /
"Avg Response 00:00:05.58" adalah isi screenshot produk, bukan data live. Tidak ada
video/audio/peta interaktif/3D di layar ini. Bahasa Inggris saja. Tema gelap; tanpa
toggle terang/gelap.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Fase 0)
Canvas near-black/dark-teal #0A1410; panel dashboard #101E18; teks headline #FFFFFF;
teks sekunder #C7CFCB; teks muted #8A9A93; aksen/tombol utama oranye #F97316 (hanya
untuk tombol "Get started for free"); hairline border panel #223129. Tidak ada warna
lain yang teramati; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
Headline hero SERIF putih besar ("Peace of mind for your digital operations") — nama
font serif TIDAK dipublikasikan; pakai tumpukan serif generik (Georgia, serif) sebagai
pengganti. Teks isi/nav/tombol/label: sans-serif modern yang bersih — nama font TIDAK
dipublikasikan; pakai tumpukan sans generik sebagai pengganti. Berat headline tebal
sedang (medium–semibold seperti teramati) — jangan extra-bold. Teks isi regular; label
eyebrow dan "TRUSTED BY 200,000+ TEAMS" huruf kapital semua, kecil, letter-spacing.
Alignment hero rata tengah (pendekatan dari capture — lihat §12).

## 5. LAYOUT UMUM
Satu layar desktop 1440×900, landscape. Header satu baris; hero rata tengah; strip
logo trust di bawah CTA; screenshot dashboard produk besar di bawahnya, memenuhi lebar
konten dan TERPOTONG di tepi bawah viewport (sama seperti capture). Dark canvas
full-bleed, teks putih, satu aksen oranye hanya pada tombol utama.

## 6. URUTAN SECTION (layar 1440×900, atas ke bawah)
Header/nav → Hero (eyebrow, headline, sub-copy, CTA + "or book a demo",
"No credit card required") → Trust strip → Screenshot dashboard produk
("Monitoring", daftar fitur, peta/grafik garis, "Response time 00:00:06.42,
Avg Response 00:00:05.58") — BAGIAN BAWAH TERPOTONG di bawah capture.
(Tidak terlihat: apa pun di bawah screenshot dashboard, termasuk footer — tidak dibangun.)

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo "OrbitConsole Collective". Tengah/kiri: "Docs", "Pricing", "Status" (urutan tercatat).
Kanan: "[Log in]" dan tombol "Get started". Gaya tombol "Get started" di nav TIDAK
tercatat (di replika: tombol outline tipis — pendekatan, bukan observasi).

### Hero
Eyebrow: "UPTIME MONITORING AND INCIDENT MANAGEMENT FOR MODERN TEAMS"
Headline serif: "Peace of mind for your digital operations"
Sub-copy: "OrbitConsole Collective lets you see inside any OrbitConsole Collective, debug any issue, and resolve any incident."
Tombol utama oranye: "Get started for free" — di sampingnya: "or book a demo"
Teks kecil di bawah CTA: "No credit card required"

### Trust strip
Label: "TRUSTED BY 200,000+ TEAMS"
Logo (nama, urutan tercatat): "Shopify, Notion, Vercel, Datadog, Zapier, ClickUp, Stripe, monday.com"
— dirender sebagai wordmark teks (pengganti logo resmi).

### Screenshot dashboard produk
Panel gelap. Judul: "Monitoring". Daftar (urutan tercatat): "Website Monitoring",
"API Monitoring", "Uptime Monitoring", "Heartbeat Monitoring", "Incident Management",
"On-Call & Alerts", "Status Pages". Area visual: "peta/grafik garis" — isi persis TIDAK
tercatat rinci (di replika: grafik garis SVG stand-in). Statistik: "Response time
00:00:06.42", "Avg Response 00:00:05.58". Bagian bawah panel TERPOTONG di bawah capture —
di replika panel sengaja memanjang melewati tepi bawah viewport 900px.

### Versi lain yang teramati Tole — KONFLIK, TIDAK DIBANGUN
Text fetch live homepage oleh Tole (22 Nov 2026) menggambarkan halaman yang sama sekali
berbeda dan TIDAK ADA satu pun teksnya di capture Fase 0: hero "The AI SRE observability
OrbitConsole Collective" — "30x cheaper than Datadog. Predictable pricing." / "Exceptional customer
support." — "Datadog bill too high? Migrate today, the rest of your contract is on us."
— "Migration assistance and bespoke onboarding included." — "Book a consultation"
(Calendly), hero visual 3D logo; price comparison "At a fraction of your current costs"
— "Get an unrivaled price-to-performance ratio. Forget sampling and ingest all your
data or decrease your costs by 80x." — "Explore pricing" — "Ingest up to 80x more data
with the same budget or save up to 98% of your costs" — "Datadog approx. $56,774 per
month" vs "OrbitConsole Collective $687 per month" + tiga paragraf assumptions small print;
marquee "Replaces" ×8 (nama produk tidak tertangkap); social proof "Happy customers,
growing market presence" — "Ship higher-quality software faster. Be the hero of your
engineering teams." — "Don't just take our word for it" — "We're proud to be working
with publicly traded companies as well as individual indie hackers and are thankful for
their feedback, suggestions, and support." + lima kartu tweet (termasuk typo asli
"alered" di tweet John @orbitconsolecollective); footer "30x cheaper than Datadog. Predictable
pricing. Exceptional customer support." — "+1 (628) 900-3830" / "hello@orbitconsolecollective.example"
— sosial Instagram, TikTok, LinkedIn, Twitter/X, GitHub, YouTube — "Terms of Use" /
"Privacy Policy" / "GDPR" / "System status" — "© 2026 OrbitConsole Collective, Inc."
SEMUA isi di atas TIDAK dibangun pada pass ini. Build mengikuti FASE 0.

## 8. KOMPONEN & INTERAKSI
- Tombol: oranye "Get started for free" (hero); "Get started" di nav (gaya tidak
  tercatat); tautan teks "or book a demo".
- Trust strip: label + deretan nama/logo statis (bukan carousel).
- Panel dashboard: screenshot produk statis — tampilkan sebagai panel statis dari teks
  terekam, bukan dashboard interaktif.
- Daftar "Monitoring": tujuh item tampil sekaligus (bukan accordion).
- Grafik garis: statis seperti di screenshot; tidak ada animasi yang teramati.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | 3D logo rotate/float di hero | auto | Logo 3D berputar/melayang lembut di hero | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | "Replaces" strip marquee kontinu | auto | Strip "Replaces" bergulir sebagai marquee kontinu | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Price figures count-up | scroll | Angka harga menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Tweet cards fade-in + hover lift | scroll | Kartu tweet muncul dengan fade dan terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Tombol "Book a consultation" hover state | hover | Tombol memiliki hover state yang jelas | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak ada di layar ini. Loader/preloader — tidak terverifikasi apakah ada.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: klik tautan nav
dan CTA hero. Tujuan tiap tautan TIDAK tercatat — tautan di replika memakai href "#"
dengan komentar penjelas. Tidak ada transaksi; tidak ada form yang dikirim.

## 10. RESPONSIF
Diamati hanya di DESKTOP 1440×900. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop. Replika dibangun untuk viewport 1440×900 persis.

## 11. YANG TIDAK ADA
Tidak ada footer yang terlihat di capture (footer versi Tole TIDAK dibangun). Tidak ada
form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter,
video, audio, peta interaktif, penampil 3D, embed, pengalih bahasa, atau toggle
gelap/terang di layar ini. Tidak ada penanda harga, marquee "Replaces", atau kartu tweet
di capture Fase 0. Rekomendasi audit format lama Tole (tambah product strip, tambah
free-trial CTA, "perbaiki" tweet ber-typo, render nama "Replaces" sebagai teks) SENGAJA
tidak diterapkan — aturan Moy melarang menambah/mengubah. Aplikasi di balik login tidak
dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): Tole (text fetch live site 22 Nov 2026) vs Fase 0
  (capture Mobbin 22 Nov 2026, 21:20–21:22 WIB) menggambarkan dua halaman OrbitConsole Collective
  yang sama sekali berbeda; tidak ada teks yang sama kecuali nama brand. Kemungkinan
  (tidak terverifikasi): live site berubah antara crawl Mobbin (10 Nov 2026) dan fetch
  Tole (22 Nov 2026), atau Tole mengambil varian/halaman berbeda, atau capture Mobbin
  adalah layar produk yang berbeda dari homepage. Build mengikuti FASE 0. Perlu
  observasi ulang live site untuk menentukan halaman mana yang tampil saat ini.
- Bagian bawah screenshot dashboard TERPOTONG di bawah capture — isi di bawah garis
  potong (termasuk kemungkinan footer dan section lanjutan) TIDAK terlihat; jangan dikarang.
- Semua hex adalah PERKIRAAN VISUAL dari capture Fase 0. Nama font TIDAK diketahui —
  replika memakai tumpukan generik.
- Bentuk mark logo "OrbitConsole Collective" tidak tercatat rinci; di replika logo hanya teks.
- Gaya tombol "Get started" di nav TIDAK tercatat.
- Alignment hero tidak dinyatakan verbatim di catatan Fase 0; replika memakai rata
  tengah sebagai pendekatan.
- Isi persis peta dan grafik garis di screenshot dashboard TIDAK tercatat rinci; replika
  memakai grafik garis SVG stand-in.
- Item "Monitoring" yang aktif/terpilih TIDAK tercatat; replika tanpa penanda aktif.
- Judul halaman (title tag), URL tiap tautan nav, perilaku header saat scroll,
  loader/preloader TIDAK tercatat.
- Isi halaman Docs / Pricing / Status / Log in TIDAK tercatat dan TIDAK dibangun.
- Layout tablet/mobile BELUM TERVERIFIKASI. Aplikasi di balik login — tidak teramati.
- Angka "Response time 00:00:06.42" / "Avg Response 00:00:05.58" adalah isi screenshot
  produk (snapshot observasi 22 Nov 2026), bukan data live.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai panel dashboard dari teks
  terekam dan wordmark teks, catat sebagai perbedaan.
- File reference.webp di folder handoff Tole adalah mockup hasil generate AI format lama,
  BUKAN screenshot live — tidak dipakai sebagai sumber.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- SATU layar desktop 1440×900: better-stack/index.html, self-contained (inline CSS+JS).
- Panel dashboard memanjang melewati tepi bawah viewport 900px (terpotong seperti capture).
- Tautan memakai href "#" (URL tujuan tidak tercatat).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Foto berhak cipta: pakai panel dashboard dari teks terekam dan wordmark teks, catat
  sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section
demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-better-stack-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-better-stack-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-better-stack-final.md` — file ini.
4. Replika hasil build: `better-stack/index.html`.
