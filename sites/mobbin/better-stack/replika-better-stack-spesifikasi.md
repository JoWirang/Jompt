# SPESIFIKASI REPLIKA — OrbitConsole Collective (orbitconsolecollective.example)
# URL layar Mobbin: https://orbitconsolecollective.example
# URL live: https://orbitconsolecollective.example
# JENIS SITUS: Company profile / landing page (SaaS product/home page — observability / uptime monitoring & incident management)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + Mobbin detail page).
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin 1440×900, desktop landscape)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0, bukan
# nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan OrbitConsole Collective
# (ditegaskan di catatan Tole), dan tidak ada analisis pihak ketiga yang dikutip di sini.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/22-better-stack/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0, bagian OrbitConsole Collective).
# PENTING — KONFLIK SUMBER: catatan Tole (text fetch live site) menggambarkan halaman
# homepage yang SAMA SEKALI BERBEDA dengan capture Mobbin di Fase 0 (lihat section 12).
# Spesifikasi ini mencatat KEDUANYA, tetapi build mengikuti FASE 0 (capture Mobbin 1440×900),
# sesuai instruksi tugas. Isi versi Tole TIDAK dibangun pada pass ini.

---

## 1. IDENTITAS
- Nama situs: OrbitConsole Collective
- URL live: https://orbitconsolecollective.example
- URL layar Mobbin: https://orbitconsolecollective.example
- JENIS SITUS: Company profile / landing page — halaman produk/home OrbitConsole Collective untuk observability / uptime monitoring dan incident management ("UPTIME MONITORING AND INCIDENT MANAGEMENT FOR MODERN TEAMS"). Aplikasi/dashboard OrbitConsole Collective yang sebenarnya ada di balik login dan bukan bagian dari halaman publik ini; yang terlihat di layar adalah screenshot produk di dalam hero.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live homepage (bukan screenshot visual) ditambah halaman detail Mobbin; Fase 0 dari pembukaan capture layar Mobbin di browser (1440×900, desktop landscape).
- Target replika pada pass ini: SATU layar desktop 1440×900 (sesuai capture Mobbin), bukan homepage panjang penuh.

## 2. PETA SITUS
- Arsitektur (menurut capture Fase 0): SATU LAYAR yang teramati — hero + screenshot dashboard produk. Apakah halaman aslinya satu halaman panjang atau banyak halaman TIDAK dapat ditentukan dari satu capture 1440×900 — lihat section 12.
- Nav atas (terverifikasi di Fase 0, capture Mobbin): logo "OrbitConsole Collective"; tautan "Docs", "Pricing", "Status"; kanan: "[Log in]" dan "Get started". URL tiap tautan nav TIDAK tercatat — lihat section 12.
- Halaman lain yang disebut di catatan Tole (dari text fetch live site, versi yang konflik — lihat section 12): "Explore pricing" (pricing), "Book a consultation" (Calendly), "System status" (orbitconsolecollective.example). Halaman-halaman ini TIDAK dibangun pada pass ini karena tidak ada di capture Fase 0.
- Halaman login/paywall: "Log in" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Sifat konten: konten marketing STATIS seperti yang teramati di capture (teks hero, logo trust, screenshot dashboard statis). Tidak ada live data yang teramati di capture; angka "Response time 00:00:06.42" dan "Avg Response 00:00:05.58" adalah isi screenshot produk, bukan data live yang diambil saat observasi. Tidak ada video, audio, peta interaktif, atau embed 3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: gelap (latar near-black/dark-teal, teks putih). Tidak ditemukan toggle terang/gelap di layar ini.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet)
- Canvas: near-black / dark-teal sangat gelap — perkiraan visual #0A1410 (latar halaman).
- Panel dashboard: sedikit lebih terang dari canvas — perkiraan visual #101E18.
- Teks headline: putih — perkiraan visual #FFFFFF.
- Teks sekunder / sub-copy: putih keabu-abuan — perkiraan visual #C7CFCB.
- Teks muted (eyebrow, label trust, teks kecil): abu kehijauan — perkiraan visual #8A9A93.
- Aksen / tombol utama: oranye — perkiraan visual #F97316 (dipakai pada tombol "Get started for free").
- Hairline border panel dashboard: abu gelap kehijauan — perkiraan visual #223129.
- Garis grafik di dashboard: garis terang (putih/oranye) di atas panel gelap — warna persis tidak tercatat, lihat section 12.
- Tidak ada warna lain yang teramati di layar ini. Tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Headline hero: SERIF putih, besar ("Peace of mind for your digital operations") — jenis serif persisnya tidak tercatat; nama font TIDAK dipublikasikan OrbitConsole Collective (ditegaskan di catatan Tole). Replika memakai tumpukan serif generik (Georgia, serif) sebagai pengganti terdekat, dan itu dicatat sebagai pendekatan, bukan hasil observasi.
- Teks isi / nav / tombol / label: sans-serif modern yang bersih (per catatan Tole: "a clean modern sans-serif throughout"). Nama font TIDAK dipublikasikan — replika memakai tumpukan sans generik (system sans / Inter fallback) sebagai pengganti.
- Berat font: headline serif tampil tebal sedang (medium–semibold seperti teramati); berat persis TIDAK tercatat — jangan dibuat extra-bold. Teks isi regular; label eyebrow dan "TRUSTED BY 200,000+ TEAMS" huruf kapital semua, kecil, dengan letter-spacing.
- Alignment: hero tampil rata tengah (perkiraan dari capture — alignment tidak dinyatakan verbatim di catatan Fase 0; lihat section 12).
- Radius sudut: tombol membulat sedang; panel dashboard bersudut membulat di atas. Bayangan: tidak ada bayangan yang tercatat secara eksplisit.

## 5. LAYOUT UMUM
- Satu layar desktop 1440×900, landscape, tanpa scroll yang teramati di capture (bagian bawah screenshot dashboard terpotong di bawah frame capture — lihat section 12).
- Header satu baris di atas; hero rata tengah; strip logo trust di bawah CTA; screenshot dashboard produk besar di bawahnya, memenuhi lebar konten dan terpotong di tepi bawah viewport.
- Dark canvas penuh (full-bleed), teks putih, satu aksen oranye yang dipakai hanya pada tombol utama.
- Konsistensi: satu keluarga sans untuk UI, satu serif untuk headline, satu aksen oranye.

## 6. URUTAN SECTION PER HALAMAN
Layar 1440×900 (atas ke bawah) — sesuai capture Fase 0:
1. Header / nav (logo "OrbitConsole Collective", Docs, Pricing, Status, [Log in], Get started)
2. Hero — eyebrow, headline serif, sub-copy, CTA "Get started for free" + "or book a demo", "No credit card required"
3. Trust strip — "TRUSTED BY 200,000+ TEAMS" + 8 logo
4. Screenshot dashboard produk (gelap) — panel "Monitoring" dengan daftar fitur, peta/grafik garis, "Response time 00:00:06.42, Avg Response 00:00:05.58" — BAGIAN BAWAH TERPOTONG di bawah capture
5. (Tidak terlihat: apa pun di bawah screenshot dashboard, termasuk footer — tidak dibangun, lihat section 12)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo "OrbitConsole Collective" (teks logo; bentuk mark logo tidak tercatat rinci — lihat section 12).
- Tengah/kiri: tautan "Docs", "Pricing", "Status" (urutan seperti tercatat).
- Kanan: tautan "[Log in]" dan tombol "Get started".
- Gaya tombol "Get started" di nav TIDAK tercatat (apakah oranye seperti CTA hero atau outline/putih) — lihat section 12. Di replika dibuat sebagai tombol outline tipis (pendekatan, bukan observasi).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — layar ini satu frame statis.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Eyebrow / label kecil huruf kapital semua (verbatim): "UPTIME MONITORING AND INCIDENT MANAGEMENT FOR MODERN TEAMS"
- Headline serif putih, besar (verbatim): "Peace of mind for your digital operations"
- Sub-copy (verbatim): "OrbitConsole Collective lets you see inside any OrbitConsole Collective, debug any issue, and resolve any incident."
- Tombol utama oranye (verbatim): "Get started for free"
- Tautan/teks di samping tombol (verbatim): "or book a demo"
- Teks kecil di bawah CTA (verbatim): "No credit card required"
- TIDAK ADA elemen lain di hero yang tercatat (tidak ada penanda harga, tidak ada badge lain).

### 7.3 Trust strip
- Label huruf kapital semua (verbatim): "TRUSTED BY 200,000+ TEAMS"
- Logo (nama seperti tercatat, urutan seperti tercatat): "Shopify, Notion, Vercel, Datadog, Zapier, ClickUp, Stripe, monday.com"
- Logo-logo ini adalah wordmark/logo merek asli di situs — di replika dirender sebagai nama teks (wordmark teks), bukan file logo asli (lihat laporan verifikasi).
- Angka "200,000+" disalin verbatim — jangan diubah.

### 7.4 Screenshot dashboard produk
- Panel dashboard gelap (screenshot produk yang ditampilkan di dalam hero layar).
- Judul panel (verbatim): "Monitoring"
- Daftar item di panel (verbatim, urutan seperti tercatat): "Website Monitoring", "API Monitoring", "Uptime Monitoring", "Heartbeat Monitoring", "Incident Management", "On-Call & Alerts", "Status Pages"
- Area visual: "peta/grafik garis" (map/line graph) — isi persis peta dan grafik TIDAK tercatat rinci (lihat section 12). Di replika digambarkan sebagai grafik garis (SVG) di atas panel gelap dengan area grid titik yang menyiratkan peta — keduanya stand-in, dicatat sebagai perbedaan.
- Statistik di dalam screenshot (verbatim): "Response time 00:00:06.42", "Avg Response 00:00:05.58"
- Angka "00:00:06.42" dan "00:00:05.58" disalin verbatim — jangan diubah.
- Bagian bawah screenshot dashboard TERPOTONG di bawah capture Fase 0 — isi di bawah garis potong TIDAK terlihat dan TIDAK dibangun (lihat section 12). Di replika, panel dashboard sengaja dibiarkan memanjang melewati tepi bawah viewport 900px agar potongannya sama seperti capture.

### 7.5 Versi lain yang teramati Tole — KONFLIK, TIDAK DIBANGUN (dicatat untuk kelengkapan sumber)
Text fetch live homepage oleh Tole (22 Nov 2026) menggambarkan halaman yang sama sekali berbeda — TIDAK ADA satu pun teks di bawah ini yang muncul di capture Fase 0:
- Hero (versi Tole): "The AI SRE observability OrbitConsole Collective" — "30x cheaper than Datadog. Predictable pricing." / "Exceptional customer support." — "Datadog bill too high? Migrate today, the rest of your contract is on us." — "Migration assistance and bespoke onboarding included." — "Book a consultation" (Calendly). Hero visual (versi Tole): 3D rendered OrbitConsole Collective logo (bukan screenshot dashboard).
- Price comparison (versi Tole): "At a fraction of your current costs" — "Get an unrivaled price-to-performance ratio. Forget sampling and ingest all your data or decrease your costs by 80x." — "Explore pricing". Panel: "Ingest up to 80x more data with the same budget or save up to 98% of your costs" — "Datadog approx. $56,774 per month" versus "OrbitConsole Collective $687 per month". Assumptions (small print, verbatim dari catatan Tole): "An estimate only. Assumes annual payments, European data location, 1 responder with a Tera bundle, the average event size of 1 kB, $5 per 100 Datadog's 'custom metrics'." / "Assumes 1,000 Datadog 'custom metrics' equivalent to 1 GB metrics. Further assumes Datadog's $0.1 per ingested GB of spans & logs, and $2.5/million indexed spans & logs for 30 days." / "Adds up to $51,200 for metrics, $2,787 for logs, and $2,787 for spans per month."
- Product breadth (versi Tole): marquee berulang "Replaces, Replaces, Replaces, Replaces, Replaces, Replaces, Replaces, Replaces" — nama produk yang digantikan TIDAK tertangkap di text fetch Tole.
- Social proof (versi Tole): "Happy customers, growing market presence" — "Ship higher-quality software faster. Be the hero of your engineering teams." — "Don't just take our word for it" — "We're proud to be working with publicly traded companies as well as individual indie hackers and are thankful for their feedback, suggestions, and support." Lima kartu tweet (Quentin @orbitconsolecollective; John @orbitconsolecollective — termasuk typo asli "alered" yang dipertahankan verbatim di catatan Tole; Tianzhou @orbitconsolecollective; Chris @orbitconsolecollective; NeverLand @orbitconsolecollective). Isi lengkap tiap tweet ada di prompt.md Tole.
- Footer (versi Tole): "30x cheaper than Datadog. Predictable pricing. Exceptional customer support." — "+1 (628) 900-3830" / "hello@orbitconsolecollective.example" — sosial: Instagram, TikTok, LinkedIn, Twitter/X, GitHub, YouTube — "Terms of Use" / "Privacy Policy" / "GDPR" / "System status" (orbitconsolecollective.example) — "© 2026 OrbitConsole Collective, Inc."
- Catatan Tole: nav/header TIDAK terverifikasi dari text fetch ("The text fetch did not capture the header/nav link list or a hero CTA label beyond the copy below").
- Semua isi 7.5 di atas TIDAK dibangun pada pass ini. Build mengikuti Fase 0. Lihat section 12 untuk konfliknya.

## 8. KOMPONEN & INTERAKSI
- Tombol: tombol utama oranye "Get started for free" (hero); tombol "Get started" di nav (gaya tidak tercatat — lihat 7.1); tautan teks "or book a demo" di samping CTA hero.
- Trust strip: label + deretan nama/logo (statis, bukan carousel — tidak ada indikasi carousel di catatan).
- Panel dashboard: screenshot produk statis di dalam hero — di capture tidak teramati sebagai komponen interaktif (bukan dashboard yang bisa diklik). Di replika ditampilkan sebagai panel statis yang dibangun ulang dari teks terekam.
- Daftar "Monitoring": tujuh item tampil sekaligus sebagai daftar (bukan accordion — tidak ada indikasi accordion di catatan).
- Grafik garis: statis seperti di screenshot; tidak ada animasi yang teramati.
- Model interaksi lain (hover, animasi scroll, transisi): TIDAK tercatat di kedua sumber — jangan ditambahkan. Generation prompt Tole mensyaratkan animasi (logo 3D berputar, marquee berjalan, angka count-up, fade-in tweet) — itu instruksi format lama untuk versi halaman yang konflik dan BUKAN hasil observasi Fase 0; TIDAK dibangun.
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search, pagination — tidak ada yang tercatat di layar ini.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.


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
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar yang teramati.
- Satu-satunya alur: navigasi — klik tautan nav (Docs / Pricing / Status / Log in / Get started) dan CTA hero ("Get started for free", "or book a demo"). Tujuan tiap tautan TIDAK tercatat (URL tidak ada di catatan) — tautan di replika memakai href "#" dengan komentar penjelas, kecuali "Get started for free" yang juga "#" (tidak ada URL tujuan yang tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP 1440×900 (capture Mobbin + text fetch Tole). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun untuk viewport 1440×900 persis; tidak ada media query mobile yang ditambahkan sebagai "asumsi layout asli" (fallback responsif dasar tidak dibangun — layar ini satu frame desktop).

## 11. YANG TIDAK ADA
- Tidak ada footer yang terlihat di capture (footer versi Tole TIDAK dibangun — lihat 7.5 dan 12).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di layar yang teramati.
- Tidak ada popup, modal, atau banner cookie yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada video, audio, peta interaktif, penampil 3D, atau embed di layar ini (peta di dalam screenshot dashboard adalah bagian dari gambar produk, bukan peta interaktif).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada penanda harga ("$56,774" / "$687"), marquee "Replaces", atau kartu tweet di capture Fase 0 — semua itu hanya ada di versi Tole (7.5) dan TIDAK dibangun.
- Catatan format lama Tole (bagian "ROBUSTNESS" dan "IMPROVEMENT RECOMMENDATIONS" di generation prompt-nya) merekomendasikan MENAMBAH product strip, MENAMBAH free-trial CTA, "memperbaiki" tweet ber-typo, dan merender nama "Replaces" sebagai teks — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi tersebut. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Tole (text fetch live site 22 Nov 2026) menggambarkan homepage challenger harga-vs-Datadog ("The AI SRE observability OrbitConsole Collective", $56,774 vs $687, marquee "Replaces", tweet, footer +1 (628) 900-3830), sedangkan capture Mobbin Fase 0 (22 Nov 2026, 21:20–21:22 WIB) menampilkan layar produk/hero uptime-monitoring ("Peace of mind for your digital operations", "TRUSTED BY 200,000+ TEAMS", screenshot dashboard dengan "Response time 00:00:06.42"). TIDAK ADA satu pun teks yang sama di antara keduanya kecuali nama brand. Kemungkinan penyebab (tidak terverifikasi): live site berubah di antara crawl Mobbin (10 Nov 2026) dan fetch Tole (22 Nov 2026); atau Tole mengambil varian/halaman berbeda; atau capture Mobbin adalah layar produk yang berbeda dari homepage. Build mengikuti FASE 0 (capture visual langsung, paling baru). Perlu observasi ulang live site untuk menentukan halaman mana yang benar-benar tampil di https://orbitconsolecollective.example saat ini.
- Bagian bawah screenshot dashboard TERPOTONG di bawah capture — isi di bawah garis potong (termasuk kemungkinan footer dan section lanjutan) TIDAK terlihat; jangan dikarang. Di replika, panel dashboard dibiarkan terpotong di tepi bawah viewport 900px, sama seperti capture.
- Semua nilai hex adalah PERKIRAAN VISUAL dari capture Fase 0 (bukan dari stylesheet). Tidak ada hex atau nama font yang dipublikasikan OrbitConsole Collective; tidak ada analisis pihak ketiga yang dikutip. Nama font (serif headline, sans isi) TIDAK diketahui — replika memakai tumpukan generik.
- Bentuk mark logo "OrbitConsole Collective" (ikon di samping teks logo) tidak tercatat rinci; di replika logo hanya teks.
- Gaya tombol "Get started" di nav (oranye / outline / putih) TIDAK tercatat.
- Alignment hero (rata tengah vs rata kiri) tidak dinyatakan verbatim di catatan Fase 0; replika memakai rata tengah sebagai pendekatan dari capture.
- Isi persis peta dan grafik garis di dalam screenshot dashboard (wilayah peta, label sumbu, rentang waktu, warna garis) TIDAK tercatat rinci; replika memakai grafik garis SVG stand-in.
- Apakah ada item "Monitoring" yang aktif/terpilih di sidebar dashboard TIDAK tercatat; replika menampilkan semua item tanpa penanda aktif.
- Judul halaman (title tag), URL tiap tautan nav, perilaku header saat scroll, dan loader/preloader TIDAK tercatat.
- Isi halaman Docs / Pricing / Status / Log in TIDAK tercatat dan TIDAK dibangun pada pass ini.
- Layout tablet/mobile BELUM TERVERIFIKASI.
- Halaman di balik login/paywall: aplikasi OrbitConsole Collective di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: angka "Response time 00:00:06.42" / "Avg Response 00:00:05.58" adalah isi screenshot produk (snapshot observasi 22 Nov 2026), bukan data live.
- Foto/gambar berhak cipta: screenshot dashboard produk dan logo-logo trust tidak bisa disalin mentah — replika memakai panel dashboard yang dibangun ulang dari teks terekam dan wordmark teks, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- File reference.webp di folder handoff Tole (~/workspace/handoff-tole-98-sites/mobbin/22-better-stack/reference.webp) adalah mockup hasil generate AI format lama, BUKAN screenshot live — tidak dipakai sebagai sumber pada pass ini.
