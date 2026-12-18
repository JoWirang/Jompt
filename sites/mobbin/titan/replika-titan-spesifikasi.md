# SPESIFIKASI REPLIKA — BeaconStack Group (beaconstackgroup.example)
# URL: https://beaconstackgroup.example (live site, per catatan Tole)
# URL HALAMAN OBSERVASI FASE 0: https://beaconstackgroup.example (halaman generik galeri layar "Explore site designs" — BUKAN URL layar BeaconStack Group yang spesifik; tidak ada URL layar BeaconStack Group di galeri layar)
# JENIS SITUS: Company profile / landing page (fintech / wealth management untuk tech professionals)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site, 8 Nov 2026 crawl galeri layar). Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, halaman explore galeri layar)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (bukan dari BeaconStack Group dan bukan dari observasi visual) dan ditandai "third-party reported" di tiap tempat
# muncul. Hex lain adalah PERKIRAAN VISUAL dari preview card galeri layar.
# PENTING: Fase 0 TIDAK membuka satu layar BeaconStack Group yang berdedikasi. Yang teramati adalah KARTU PREVIEW
# hero BeaconStack Group di halaman explore galeri layar — ini preview card, BUKAN halaman layar khusus yang terverifikasi
# penuh. Spesifikasi ini bersandar pada prompt.md Tole + preview card itu; status preview-card dicatat
# sebagai item Critical di section 12 dan di laporan verifikasi.
# Sumber: ~/workspace/handoff-tole-98-sites/galeri/27-beaconstack/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website/galeri-fase-0-batch3-2026-11-22.md (Fase 0, item 7).

---

## 1. IDENTITAS
- Nama situs: BeaconStack Group
- URL live site (per catatan Tole): https://beaconstackgroup.example
- URL halaman observasi Fase 0: https://beaconstackgroup.example (halaman generik galeri layar "Explore site designs"; BeaconStack Group muncul di sana sebagai kartu trending pertama, "What's trending #1"). TIDAK ADA URL layar BeaconStack Group yang spesifik di galeri layar.
- JENIS SITUS: Company profile / landing page — fintech / wealth management untuk tech professionals. Maker (per catatan Tole): BeaconStack Group Global Capital Management, Inc. (BeaconStack Group Global Capital Management USA LLC, SEC Registered Investment Advisor, founded 2017).
- Tag galeri layar: "Hero Section, Finance, Black & White, Illustration, Minimal".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live homepage (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan halaman explore galeri layar di browser (preview card hero BeaconStack Group, setelah scroll).
- Status observasi: PREVIEW CARD — bukan halaman layar BeaconStack Group yang berdedikasi. Lihat section 12.

## 2. PETA SITUS
- Arsitektur: menurut catatan Tole, homepage live adalah SATU HALAMAN panjang (hero → logo strip → stats → testimonial → journey → resources). Arsitektur ini TIDAK terverifikasi di Fase 0, karena Fase 0 hanya melihat preview card hero di halaman explore galeri layar.
- Halaman utama untuk ditiru pada pass ini: SATU LAYAR hero (1440×900) seperti yang terlihat di preview card galeri layar — itu satu-satunya tampilan yang terverifikasi secara visual di Fase 0.
- Nav yang terlihat di preview card Fase 0 (header hero): BeaconStack Group, Offerings, About, Blog, Login, Join BeaconStack Group. URL tiap item nav TIDAK tercatat — jangan dikarang.
- Halaman di balik login/paywall: "Login" mengarah ke area yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Sifat konten: konten marketing STATIS seperti yang terekam (teks, angka, ilustrasi). Elemen dinamis yang dicatat Tole: video produk desktop (product/desktop.mp4) yang ditautkan di hero live — video itu TIDAK ditonton dan TIDAK teramati di preview card Fase 0. Tidak ada harga live, stok, atau feed yang teramati. Bahasa: Inggris saja seperti yang teramati. Mode gelap/terang: tidak teramati; tidak ditemukan toggle tema.

## 3. PALET WARNA
- Menurut Fase 0 (preview card, perkiraan visual): latar PUTIH, teks dan ilustrasi HITAM. Itu yang terlihat di preview card — hitam-putih, minimal, sesuai tag galeri layar "Black & White".
- Menurut catatan Tole (deskripsi + third-party reported — BUKAN dari BeaconStack Group):
  - Canvas warm ivory paper — dilaporkan pihak ketiga sebagai #FDFEFA (third-party reported).
  - Teks warm near-black ink — dilaporkan pihak ketiga sebagai #12100E (third-party reported).
  - Tombol pill charcoal — dilaporkan pihak ketiga sebagai #171717 / #1d1b19 (third-party reported).
  - Permukaan warm stone — dilaporkan pihak ketiga sebagai #E2E2DE / #f3efeb (third-party reported).
  - Hairline — dilaporkan pihak ketiga sebagai #e9eaeb / #dfddda (third-party reported).
  - Aksen amber #ff9900 — dilaporkan pihak ketiga HANYA di halaman editorial, bukan di homepage (third-party reported).
- KONFLIK WARNA (lihat section 12): Fase 0 melihat latar putih + teks hitam di preview card; catatan Tole mendeskripsikan warm ivory paper + warm ink. Build mengikuti FASE 0 (putih/hitam seperti teramati di preview card). Nilai third-party reported di atas TIDAK dipakai di build hero; dicatat di sini hanya sebagai laporan pihak ketiga.
- Semua hex di atas: yang berlabel "third-party reported" berasal dari analisis pihak ketiga, bukan dari BeaconStack Group; yang tanpa label adalah perkiraan visual dari preview card galeri layar.

## 4. TIPOGRAFI
- Satu keluarga grotesque sans di seluruh situs (per catatan Tole). Analisis pihak ketiga melaporkan font display/body sebagai grotesque sans kustom (third-party reported) — nama font ini TIDAK dinyatakan di mana pun di live page itu sendiri, jadi dilaporkan sebagai analisis pihak ketiga, bukan fakta terverifikasi di halaman.
- Headline bersifat editorial, unhurried, sentence case, dengan leading yang lega; label kecil kompak (per catatan Tole).
- Berat font: headline di preview card Fase 0 teramati sebagai bobot sedang/regular yang besar — jangan dibuat extra-bold. Berat persis TIDAK terverifikasi; jangan dikarang.
- Tidak ada nama font yang dipublikasikan BeaconStack Group — jangan karang nama font lain.
- Radius sudut: tombol pill membulat penuh (per catatan Tole, "pill-button language"). Bayangan: tidak teramati. Divider: hairline tipis (per catatan Tole).

## 5. LAYOUT UMUM
- Satu kolom terpusat, hero dengan header di atas, headline besar, dua tombol, sub-copy, ilustrasi skyline lebar di bawah teks, dan baris statistik di bagian bawah layar (seperti teramati di preview card Fase 0).
- Latar putih, teks hitam, ilustrasi hitam-putih, tanpa dekorasi warna pada antarmuka (sesuai tag "Black & White, Minimal").
- Konsistensi (per catatan Tole): satu keluarga tipe, satu bahasa pill-button, hairline divider, spacing editorial yang lega. Warna hanya dibawa oleh logo employer dan fotografi (di luar hero yang teramati di Fase 0).

## 6. URUTAN SECTION PER HALAMAN
Layar hero yang terverifikasi di Fase 0 (preview card), atas ke bawah:
1. Header / nav — "BeaconStack Group, Offerings, About, Blog, Login, Join BeaconStack Group"
2. Baris pengumuman — "NEW How BeaconStack Group is helping Big Tech Employees"
3. Headline — "Wealth managed from the palm of your hand"
4. Tombol — "JOIN BeaconStack Group >" dan "SEE WHY"
5. Sub-copy — "The modern wealth advisor, built for the age of acceleration"
6. Ilustrasi skyline kota hitam-putih (gedung, pohon, burung)
7. Baris statistik — "Assets Under Management $1.1B, All-in Advisory Fee 0.4%, Awards Won 10, See Disclosures"

Urutan section DI BAWAH hero menurut catatan Tole SAJA (TIDAK terverifikasi di Fase 0 — tidak dibangun pada pass ini):
8. Employer logo strip — Orchard, Microgrid, Metaform, CloudForce, Chatterly, Soundwave, Stayhub, Paywell
9. Audience + stats band — "$1.2 Billion / assets under management", "10,000+ / Clients", "SEC / Registered Investment Advisor", "2017 / Founded", footnote "AUM and client count are as of 9/30/2026.", link "Learn more"
10. Testimonial — "“Greater clarity and confidence”" + kutipan Priya Anand & Rohan Varma
11. Journey — "Your journey with BeaconStack Group" (4 langkah)
12. Resources — "Resources" + deskripsi + link "Resources"

## 7. PER SECTION
### 7.1 Header / nav (terverifikasi Fase 0, preview card)
- Kiri: wordmark "BeaconStack Group".
- Tengah/kanan: tautan "Offerings", "About", "Blog", "Login", "Join BeaconStack Group".
- Urutan persis seperti tercantum di Fase 0: "BeaconStack Group, Offerings, About, Blog, Login, Join BeaconStack Group".
- TIDAK ADA tombol pill "Book a 20-minute intro call" di nav — itu rekomendasi dari generation prompt format lama Tole, BUKAN elemen yang teramati. Aturan Moy melarang menambah elemen: TIDAK dibangun (lihat section 11 dan laporan verifikasi).
- Perilaku header saat scroll TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Baris pengumuman (terverifikasi Fase 0, preview card)
- Teks (verbatim): "NEW How BeaconStack Group is helping Big Tech Employees"
- "NEW" adalah label/badge kecil di depan teks; posisi persisnya di atas headline.

### 7.3 Hero — headline, tombol, sub-copy (terverifikasi Fase 0, preview card)
- Headline (verbatim, mengikuti FASE 0): "Wealth managed from the palm of your hand"
- Tombol (verbatim): "JOIN BeaconStack Group >" dan "SEE WHY"
- Sub-copy (verbatim): "The modern wealth advisor, built for the age of acceleration"
- KONFLIK HEADLINE (lihat section 12): catatan Tole melaporkan headline live sebagai "The wealth manager for tech professionals" — tetapi Tole sendiri mencatat headline itu TIDAK tertangkap di fetch dan hanya dilaporkan pihak ketiga. Fase 0 (preview card) membaca headline "Wealth managed from the palm of your hand". Build mengikuti FASE 0.

### 7.4 Hero — ilustrasi skyline (terverifikasi Fase 0, preview card)
- Ilustrasi skyline kota HITAM-PUTIH: gedung, pohon, burung. Posisi: di bawah teks hero, membentang lebar.
- Ilustrasi ini berhak cipta — replika memakai pengganti (gambar garis/SVG yang digambar ulang menyerupai skyline hitam-putih) dan mencatatnya sebagai perbedaan di laporan verifikasi.

### 7.5 Baris statistik (terverifikasi Fase 0, preview card)
- Statistik (verbatim, mengikuti FASE 0): "Assets Under Management $1.1B", "All-in Advisory Fee 0.4%", "Awards Won 10", "See Disclosures"
- KONFLIK ANGKA (lihat section 12): catatan Tole mencatat stat band live sebagai "$1.2 Billion / assets under management", "10,000+ / Clients", "SEC / Registered Investment Advisor", "2017 / Founded" dengan footnote "AUM and client count are as of 9/30/2026." — dan Tole sendiri mencatat konflik internal $1.1B (deskripsi halaman) vs $1.2B (stat on-page). Build mengikuti FASE 0: $1.1B, 0.4%, 10.

### 7.6 Employer logo strip (catatan Tole SAJA — tidak terverifikasi Fase 0)
- Logo: Orchard, Microgrid, Metaform, CloudForce, Chatterly, Soundwave, Stayhub, Paywell — masing-masing dalam varian SVG gelap dan berwarna.
- Frasa pengantar (per catatan Tole): "We manage wealth for professionals at leading tech companies, from pre-IPO stock options to public company RSUs." — kalimat ini adalah bagian dari section audience + stats (7.7), bukan caption strip.
- Caption "Our clients work at…" adalah REKOMENDASI audit Tole, BUKAN teks yang teramati — jangan dibangun.
- Section ini TIDAK dibangun pada pass ini (hanya hero yang terverifikasi di Fase 0).

### 7.7 Audience + stats band (catatan Tole SAJA — tidak terverifikasi Fase 0)
- Teks (verbatim, per catatan Tole): "We manage wealth for professionals at leading tech companies, from pre-IPO stock options to public company RSUs."
- Empat sel stat (verbatim): "$1.2 Billion / assets under management" — "10,000+ / Clients" — "SEC / Registered Investment Advisor" — "2017 / Founded"
- Footnote (verbatim): "AUM and client count are as of 9/30/2026."
- Link: "Learn more"
- KONFLIK dengan Fase 0: lihat 7.5 dan section 12. Section ini TIDAK dibangun pada pass ini.

### 7.8 Testimonial (catatan Tole SAJA — tidak terverifikasi Fase 0)
- Judul kutipan (verbatim): "“Greater clarity and confidence”"
- Kutipan (verbatim): "“Before BeaconStack Group, we were navigating complex equity compensation, concentrated stock positions, and tax decisions across multiple employers without a unified strategy. Elena and the BeaconStack Group team created a clear, personalized plan spanning our Northwind, Quarry Data, and Orchard equity, tax exposure, retirement accounts, and broader investments.”"
- Nama (verbatim): "Priya Anand & Rohan Varma"
- Disclaimer (verbatim): "Testimonials were provided by current BeaconStack Group clients during September 2026 and no compensation was provided."
- Catatan Tole: disclaimer lengkap juga berbunyi (per generation prompt-nya): "Testimonials were provided by current BeaconStack Group clients during September 2026 and no compensation was provided. The testimonials reflect the clients' opinions at the time, and do not represent the experiences of all clients as individual experiences will vary." — kalimat kedua ini HANYA muncul di generation prompt Tole, bukan di bagian audit/observasi — perlakukan sebagai tidak terverifikasi (lihat section 12).
- Toggle "Disclosures" untuk menyembunyikan disclaimer adalah REKOMENDASI audit Tole, BUKAN perilaku yang teramati — jangan dibangun.
- Section ini TIDAK dibangun pada pass ini.

### 7.9 Journey — "Your journey with BeaconStack Group" (catatan Tole SAJA — tidak terverifikasi Fase 0)
- Judul section (verbatim): "Your journey with BeaconStack Group"
- Langkah 1 (verbatim): "1. Intro call — A 20-minute call with an advisor. Share your goals, and we'll show you what we'd do."
- Langkah 2 (verbatim): "2. Your plan — A written plan for your goals, equity, and taxes. Nothing moves until you say yes."
- Langkah 3 (verbatim): "3. Move & invest — We transfer your accounts to BeaconStack Group in-kind. Then we diversify your stock, harvest losses, and put cash to work."
- Langkah 4 (verbatim): "4. Adjust as life changes — Your wealth team stays with you through reviews, vests, tax season, and whatever comes next."
- Catatan "Price Range: 0.40%" (per catatan Tole, dari data halaman, bukan section yang terlihat) dan catatan fee "0.40% of assets under management" di generation prompt Tole adalah rekomendasi penambahan, BUKAN copy yang teramati — jangan dibangun.
- Section ini TIDAK dibangun pada pass ini.

### 7.10 Resources (catatan Tole SAJA — tidak terverifikasi Fase 0)
- Judul (verbatim): "Resources"
- Deskripsi (verbatim): "Guides, market insights, and explainers on equity comp, taxes, and investing, written by our wealth and investment teams."
- Link: "Resources"
- Imagery gedung/latar: dideskripsikan Tole sebagai "building/background imagery" — detail tidak tercatat.
- Section ini TIDAK dibangun pada pass ini.

### 7.11 Video produk hero (catatan Tole SAJA — tidak teramati)
- Video desktop ditautkan di hero live: product/desktop.mp4, dengan caption (verbatim): "For illustrative purposes only; not an actual client or actual client data."
- Video TIDAK ditonton; perilaku playback TIDAK teramati; tidak terlihat di preview card Fase 0. TIDAK dibangun pada pass ini.
- Deskripsi bisnis dari data halaman (per catatan Tole, bukan section yang terlihat): "Business: BeaconStack Group" — "Price Range: 0.40%" — "Description: Professional wealth management from your phone. Award-winning investment strategies for tech employees and couples with $1.1B assets under management." — angka $1.1B di sini KONFLIK dengan $1.2B stat on-page (lihat section 12).

### 7.12 Footer (TIDAK tercatat di kedua sumber)
- Isi footer, tautan legal, baris copyright, dan kontak TIDAK tercatat di catatan Tole maupun Fase 0 — lihat section 12. TIDAK dibangun pada pass ini.

## 8. KOMPONEN & INTERAKSI
- Tombol: "JOIN BeaconStack Group >" (tombol utama, terverifikasi Fase 0) dan "SEE WHY" (tombol kedua, terverifikasi Fase 0). Gaya pill/charcoal dilaporkan Tole; di preview card Fase 0 tombol tampil hitam di atas putih. Perilaku klik TIDAK teramati (tidak ada navigasi yang diuji).
- Badge/label "NEW" di depan baris pengumuman (terverifikasi Fase 0).
- Baris statistik: empat item dengan label + angka (terverifikasi Fase 0) — apakah angka menghitung naik saat scroll atau statis TIDAK teramati; di replika ditampilkan statis (keadaan akhir).
- Ilustrasi skyline: gambar statis hitam-putih (terverifikasi Fase 0 sebagai gambar; animasi TIDAK teramati).
- Komponen dari catatan Tole SAJA (tidak terverifikasi, tidak dibangun pada pass ini): employer logo strip (SVG gelap + warna), stat band empat sel, kartu testimonial panjang, journey 4 langkah bernomor, kartu teaser resources, tautan video produk desktop.
- Interaksi yang dideskripsikan Tole sebagai animasi (scroll reveal lambat, hero gelap yang "resolves into ivory" saat scroll, logo fade-in satu per satu, stat count-up, highlight langkah journey berurutan) TIDAK teramati di browser yang ter-render — itu deskripsi dari generation prompt format lama, bukan observasi. Jangan dibangun sebagai animasi; tampilkan keadaan akhir statis.
- State komponen: empty/no-data, loading, error, hover, aktif/nonaktif — TIDAK tercatat di kedua sumber. Filter/sort/search, pagination, load more — tidak ada yang tercatat.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 10 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis galeri layar (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Slow scroll reveals | scroll | Reveal scroll yang pelan dan tidak terburu-buru | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Hero gelap berubah jadi ivory saat scroll | scroll | Hero gelap berangsur menjadi ivory saat pengguna scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Product video muted + poster frame fallback | auto | Video produk diputar bisu dengan frame poster statis sebagai fallback | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Stat numbers count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Employer logos fade-in satu per satu | scroll | Logo employer muncul satu per satu dengan fade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Testimonial disclosure toggle | klik | Disclosure testimoni membuka/menutup | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Journey steps highlight berurutan | scroll | Langkah journey tersorot berurutan saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 10 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati. Satu-satunya alur yang tersirat: navigasi — klik tautan nav (Offerings, About, Blog) → halaman terkait (URL tidak tercatat); klik "Login" → area yang di-gate (tidak dimasuki); klik "Join BeaconStack Group" → alur pendaftaran (tidak teramati, tidak dibangun).
- Menurut catatan Tole, aksi utama live site adalah booking "20-minute intro call" — tetapi itu hanya disebut di dalam langkah 1 journey (7.9), bukan sebagai tombol yang teramati di hero. Tidak ada transaksi yang diselesaikan saat observasi; tidak ada form yang dikirim.

## 10. RESPONSIF
- Diamati hanya di DESKTOP 1440×900 (preview card Fase 0; text fetch Tole). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole: halaman live menautkan video desktop terpisah (product/desktop.mp4), yang mengisyaratkan media khusus perangkat — rendering-nya TIDAK terverifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol pill "Book a 20-minute intro call" di nav atau setelah journey — itu rekomendasi audit format lama Tole, BUKAN elemen situs asli yang teramati. Replika TIDAK menambahkannya.
- Tidak ada catatan fee satu baris "0.40% of assets under management" di dekat journey/CTA — itu rekomendasi audit Tole, bukan copy teramati.
- Tidak ada toggle "Disclosures" di testimonial — rekomendasi audit Tole, bukan perilaku teramati.
- Tidak ada caption "Our clients work at…" di bawah logo strip — rekomendasi audit Tole, bukan teks teramati.
- Tidak ada headline yang di-server-render di atas video sebagai "perbaikan" — itu rekomendasi robustness format lama Tole; replika mengikuti headline yang teramati di Fase 0.
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter yang teramati di hero preview card.
- Tidak ada video yang diputar di preview card Fase 0; tidak ada pemutar video/audio di replika.
- Tidak ada pengalih bahasa atau toggle gelap/terang yang teramati.
- Footer tidak dibangun karena isinya tidak tercatat di kedua sumber.
- Section di bawah hero (logo strip, stats band, testimonial, journey, resources) TIDAK dibangun pada pass ini karena hanya tercatat di catatan Tole (text fetch, tanpa verifikasi visual di Fase 0) dan build pass ini adalah SATU layar hero yang terverifikasi di preview card.
- Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi — aturan Moy (tiru situs apa adanya, jangan tambah/ubah) MENANG atas instruksi format lama Tole.

## 12. YANG BELUM PASTI
- STATUS PREVIEW CARD (Critical): Fase 0 TIDAK membuka satu layar BeaconStack Group yang berdedikasi. Yang teramati adalah kartu preview hero BeaconStack Group di halaman explore galeri layar (https://beaconstackgroup.example). Replika bersandar pada prompt.md Tole + preview card ini. Seluruh layar di bawah hero TIDAK terverifikasi secara visual; bagian yang hanya berasal dari catatan Tole ditandai di section 7 dan TIDAK dibangun pada pass ini.
- KONFLIK HEADLINE: Tole melaporkan (pihak ketiga, tidak tertangkap di fetch) "The wealth manager for tech professionals"; Fase 0 (preview card) membaca "Wealth managed from the palm of your hand". Build mengikuti FASE 0. Perlu cek ulang live di https://beaconstackgroup.example
- KONFLIK NAV: catatan Tole menyatakan label nav TIDAK terverifikasi (text fetch tidak mengembalikan label nav). Label nav di spesifikasi ini ("Offerings, About, Blog, Login, Join BeaconStack Group") berasal dari Fase 0 (preview card).
- KONFLIK STATISTIK: Fase 0 — "Assets Under Management $1.1B, All-in Advisory Fee 0.4%, Awards Won 10, See Disclosures". Tole — "$1.2 Billion / assets under management, 10,000+ / Clients, SEC / Registered Investment Advisor, 2017 / Founded" + footnote "AUM and client count are as of 9/30/2026." Tole sendiri mencatat konflik internal $1.1B (deskripsi halaman) vs $1.2B (stat on-page). Build mengikuti FASE 0.
- KONFLIK WARNA: Fase 0 melihat latar putih + teks/ilustrasi hitam di preview card; Tole mendeskripsikan warm ivory paper + warm ink (hex third-party reported #FDFEFA / #12100E). Build mengikuti FASE 0.
- KONFLIK SUB-COPY vs AUDIENCE: Fase 0 membaca sub-copy hero "The modern wealth advisor, built for the age of acceleration"; Tole mencatat kalimat audience "We manage wealth for professionals at leading tech companies, from pre-IPO stock options to public company RSUs." Keduanya dicatat apa adanya; hubungan/posisi relatif keduanya di halaman live tidak terverifikasi.
- Kalimat kedua disclaimer testimonial ("The testimonials reflect the clients' opinions at the time, and do not represent the experiences of all clients as individual experiences will vary.") hanya muncul di generation prompt Tole, bukan di bagian observasi — tidak terverifikasi.
- Header nav: URL tiap item, perilaku saat scroll (fixed? menyusut? hilang?), dan apakah ada dropdown — TIDAK tercatat.
- Video produk desktop (product/desktop.mp4): tidak ditonton; perilaku playback, poster frame, dan caption "For illustrative purposes only; not an actual client or actual client data." TIDAK terverifikasi secara visual.
- Footer: isi, tautan legal, baris copyright, kontak — TIDAK tercatat di kedua sumber.
- Semua nilai hex dan nama font (grotesque sans kustom, #FDFEFA, #12100E, #171717, #E2E2DE, #f3efeb, #e9eaeb, #dfddda, #ff9900): third-party reported, bukan dari BeaconStack Group dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Tech stack framework JS: dilaporkan pihak ketiga (URL gambar _/_next/image), bukan fakta yang diverifikasi di halaman.
- Perilaku animasi (scroll reveal, hero gelap yang berubah jadi ivory, logo fade-in, stat count-up, highlight journey): dideskripsikan di generation prompt Tole, TIDAK teramati di browser yang ter-render.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: isi tidak teramati, tidak dibangun.
- Konten dinamis: angka AUM/fee adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta: ilustrasi skyline hitam-putih tidak bisa disalin mentah — replika memakai pengganti yang digambar ulang dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
