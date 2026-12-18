# SPESIFIKASI REPLIKA — MetricFlow Craft
# URL: https://metricflowcraft.example
# JENIS SITUS: SaaS/dashboard landing page (alat kreatif AI untuk video, gambar & audio)
# Tanggal observasi: 22 Nov 2026 (Gallery research 14:51–15:04 WIB; Fase 0 19:06–19:09 WIB, Environment 2)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md bagian "10. MetricFlow Craft"
# (observasi Fase 1) + replika-website/lapa-fase-0-batch1-2026-11-22.md
# bagian "10. MetricFlow Craft" (Fase 0). Tidak ada observasi live tambahan di pass ini.

---

## 1. IDENTITAS
- Nama situs: MetricFlow Craft (10 MetricFlow Craft — Gallery batch 1)
- URL: https://metricflowcraft.example
- JENIS SITUS: SaaS/dashboard landing page — alat kreatif AI untuk video, gambar & audio. Bukan toko, bukan blog, bukan portofolio. Alat sebenarnya adalah aplikasi gated di metricflowcraft.example (login/signup; tampilan luar saja).
- Gallery: https://metricflowcraft.example — Categories: Artificial Intelligence, Software, Design, SaaS, Creative, Social Media; Colours: Multiple Colors; Typeface: wide extended display sans.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Homepage (/) halaman utama.
- Halaman utama (ditiru dulu): Homepage — https://metricflowcraft.example
- Halaman 2: Pricing — https://metricflowcraft.example — dicapai dari tautan "Pricing" di header. Catatan observasi: tautan nav "Pricing" TIDAK bernavigasi saat diklik di sesi observasi, sehingga halaman pricing dicapai langsung lewat URL https://metricflowcraft.example
- Halaman 3: satu halaman produk AI Video — dicapai lewat menu dropdown "AI Video" di header. Tautan anak dropdown TERTUTUP / tidak terekspos di DOM homepage, jadi URL persis halaman AI Video TIDAK terverifikasi dari homepage.
- Halaman produk lain (tidak dibangun di pass ini): AI Image dan AI Audio — juga lewat menu dropdown, tautan anak tidak terekspos di DOM homepage.
- Header: AI Video, AI Image, AI Audio (menu dropdown — tautan anak tertutup/tidak terekspos di DOM homepage), Pricing /pricing, Enterprise, Resources, Developers (eksternal https://metricflowcraft.example), Login (eksternal https://metricflowcraft.example), Try MetricFlow Craft (eksternal https://metricflowcraft.example).
- Hierarki: Home → (halaman produk AI Video / AI Image / AI Audio via dropdown) → Pricing, Enterprise, Resources/Blog, Developers. Replikasi dulu: homepage + Pricing + satu halaman produk AI Video.
- Footer mencantumkan: Video Apps, Image Apps, Audio Apps, MetricFlow Craft MCP, Chat App, iOS, Pricing, Enterprise, API Club, Enterprise API, Research, Blog, Experiments, Contact, Referral, Help, Support, Terms, Privacy, Cookies, DMCA. URL persis tiap tautan footer TIDAK terverifikasi dari homepage — jangan dikarang.
- Tautan eksternal terverifikasi: Developers → https://metricflowcraft.example Login → https://metricflowcraft.example Try MetricFlow Craft → https://metricflowcraft.example
- Halaman di balik login/paywall: aplikasi sebenarnya di metricflowcraft.example (login/signup) adalah gated — hanya tampilan luarnya yang ditiru; isi aplikasi tidak direplikasi.
- Sifat konten: STATIS (konten marketing), dengan promo sensitif waktu ("Unlimited Vanta 3.0 this week") dan galeri contoh video/gambar hasil AI. Video: YA — hero dan galeri berupa output video/gambar AI (tombol "See it in action"). Tanpa audio, peta, 3D, atau embed YouTube/Instagram di homepage. Inggris saja. Tanpa toggle gelap/terang.
- KONFLIK CATATAN FASE 0: file Fase 0 menulis "Tanpa toggle gelap/terang (hero fotografis terang/beige)". Research Fase 1 (dan penugasan) mencatat hero berlatar hampir hitam (~#1A1A1A). Spesifikasi ini mengikuti research Fase 1: hero GELAP ~#1A1A1A. Frasa "hero fotografis terang/beige" di Fase 0 TIDAK dipakai — kemungkinan merujuk pada halaman lain / salah catat; lihat section 12.

## 3. PALET WARNA (perkiraan visual)
- Latar hero/homepage: hampir hitam ~#1A1A1A (perkiraan)
- Teks hero: putih ~#FFFFFF
- Nav pill mengambang: abu gelap ~#2A2A2A (perkiraan)
- Pill "TRY MetricFlow Craft": putih ~#FFFFFF dengan teks gelap
- Pill "SEE IT IN ACTION": abu gelap ~#2A2A2A (perkiraan) dengan teks putih
- Pill "TRY NOW" (kartu pengumuman): putih ~#FFFFFF
- Latar halaman Pricing: krem/beige terang ~#F5EFE3 (perkiraan) — kontras sengaja dengan homepage gelap
- Teks halaman Pricing: hitam ~#111111 (perkiraan)
- Aksen lain: tidak ada warna aksen tunggal yang tercatat — Gallery mencatat Colours: Multiple Colors (galeri contoh AI berwarna-warni). Jangan mengarang satu warna aksen.
- Kartu pengumuman: garis metalik vertikal (abu metalik ~#9A9A9A, perkiraan)

## 4. TIPOGRAFI
- Font: wide extended display sans (nama dipublikasikan Gallery). Dipakai untuk teks hero ("AI CREATIVE TOOLS", "BUILT FOR CREATIVES") dan heading "PRICING" di halaman pricing.
- "AI CREATIVE TOOLS": kecil, spasi lebar (wide-spaced / letterspaced).
- "BUILT FOR CREATIVES": raksasa, dua level di bawah label kecil.
- "PRICING": hitam raksasa, wide extended display sans.
- Berat font: TIDAK tercatat berat pastinya — jangan dikarang; tulis "berat teramati: tebal (bold, teramati)" hanya bila sesuai render; di spesifikasi ini: berat tidak terverifikasi persis, jangan diubah-ubah saat build (pakai bold yang wajar untuk display).
- Subhead hero rata kanan.
- Radius sudut: pill (membulat penuh) untuk nav, tombol "TRY MetricFlow Craft", "SEE IT IN ACTION", "TRY NOW", "Login", "Try MetricFlow Craft". Radius kartu plan / kartu pengumuman: tidak tercatat persis — lihat section 12.
- Bayangan: tidak tercatat — jangan ditambah/dikarang.

## 5. LAYOUT UMUM
- Homepage: hero gelap satu layar dengan nav pill mengambang di tengah atas; kartu pengumuman di kanan atas; subhead rata kanan; dua pill tombol di kiri bawah.
- Halaman Pricing: latar krem/beige terang, kontras sengaja dengan homepage gelap.
- Header: nav pill abu gelap mengambang (floating) di tengah atas — BUKAN bar penuh lebar. Di kanan: pill gelap "Login" + pill putih "Try MetricFlow Craft".
- Jarak antar-section, lebar maksimum container, padding sisi: TIDAK tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah — hanya yang terobservasi):
1. Header — nav pill mengambang (tengah atas) + "Login" / "Try MetricFlow Craft" (kanan)
2. Hero — "AI CREATIVE TOOLS" / "BUILT FOR CREATIVES" + subhead rata kanan + "TRY MetricFlow Craft" / "SEE IT IN ACTION" (kiri bawah) + kartu pengumuman (kanan atas)
3. Galeri contoh video/gambar hasil AI — ADA (hero dan galeri berupa output video/gambar AI), TETAPI urutan section di bawah hero, judul section, dan isi galeri TIDAK tercatat di research — lihat section 12.
4. Footer — kolom Product/Developers/Company/Resources, tautan sosial, ©2026 MetricFlow Craft.

Halaman Pricing (https://metricflowcraft.example atas ke bawah):
1. Header (sama dengan homepage — tidak diverifikasi terpisah; lihat section 12)
2. Heading "PRICING" (dengan animasi reveal huruf staggered — terekam di tengah animasi)
3. Baris "We're committed to bringing you the best price always in market."
4. Toggle Monthly / Yearly (Save 20%)
5. Empat kartu plan: Free / Starter / Creator / Fancy (Fancy dengan slider jumlah bulanan)
6. Kalkulator "FIND YOUR PLAN"
7. Enterprise Custom
8. Tabel COMPARE PLANS
9. Tabel "WHAT YOUR MONTHLY CREDITS MAKE"
10. CREDIT PACKS
11. Slider ONE-TIME TOP UP
12. FAQ (11 pertanyaan)
13. Catatan "Last updated: October 28, 2026"
14. Footer — kolom Product/Developers/Company/Resources, tautan sosial, ©2026 MetricFlow Craft.

Halaman produk AI Video: isi TIDAK terobservasi (hanya label nav "AI Video") — lihat section 12. Di pass ini dibangun sebagai halaman produk minimal dengan header/footer yang sama.

## 7. PER SECTION
### 7.1 Header / navigasi (semua halaman)
- Nav pill abu gelap mengambang di tengah atas. Tautan berurutan: "AI Video" / "AI Image" / "AI Audio" / "Pricing" / "Enterprise" / "Resources" / "Developers".
- "AI Video", "AI Image", "AI Audio" adalah menu dropdown — tautan anaknya tertutup/tidak terekspos di DOM homepage (isi dropdown TIDAK terobservasi — jangan dikarang).
- Kanan: pill gelap "Login" (→ https://metricflowcraft.example) + pill putih "Try MetricFlow Craft" (→ https://metricflowcraft.example).
- "Developers" eksternal → https://metricflowcraft.example "Pricing" → /pricing.
- Logo: TIDAK tercatat bentuk/teks/posisinya di research — lihat section 12. Jangan mengarang logo.
- TIDAK ADA: kolom pencarian, ikon keranjang, pengalih bahasa, jam live.

### 7.2 Hero (homepage)
- Latar: hampir hitam ~#1A1A1A (perkiraan).
- Tipografi putih wide extended display sans dua level:
  - Kecil spasi lebar: "AI CREATIVE TOOLS"
  - Raksasa di bawahnya: "BUILT FOR CREATIVES"
- Subhead rata kanan (verbatim, terpotong di catatan dengan elipsis — kalimat lengkapnya TIDAK tercatat): "Create anything your brain can imagine…"
- Kiri bawah: pill putih "TRY MetricFlow Craft" + pill abu gelap "SEE IT IN ACTION".
- Kanan atas: kartu pengumuman — "New Flowframes 2.0 — Real motion for your images" dengan garis metalik vertikal + pill putih "TRY NOW".
- Tombol "SEE IT IN ACTION" berkaitan dengan galeri video ("See it in action") — hero dan galeri berupa output video/gambar AI.
- TIDAK ADA di hero (sesuai catatan): tidak ada form, tidak ada harga, tidak ada statistik/angka di hero.

### 7.3 Galeri contoh (homepage)
- ADA: galeri contoh video/gambar hasil AI. Judul section, jumlah item, caption, dan isi tiap contoh TIDAK tercatat di research — lihat section 12. Di replika, galeri diganti panel pengganti (gradien + label) dan dicatat sebagai perbedaan di laporan verifikasi.

### 7.4 Pricing — heading
- Latar krem/beige terang.
- Heading raksasa hitam wide extended display sans: "PRICING" — dengan animasi reveal huruf staggered (terekam di tengah animasi saat screenshot; keadaan akhir: kata lengkap "PRICING" yang bisa dibaca — JANGAN bekukan huruf tengah animasi sebagai teks final).
- Baris di bawahnya (verbatim): "We're committed to bringing you the best price always in market."
- Toggle: Monthly / Yearly (Save 20%). Yearly = harga bulanan −20%.

### 7.5 Pricing — empat kartu plan
- Free — $0
  - "credit packs only" (tidak ada credits bulanan)
  - Paralel: "2 video · 2 image + audio in parallel"
  - "no watermark"
  - "no commercial license"
- Starter — $10/mo
  - "600 credits/month"
  - "60 credits/$1"
  - Paralel: "2 video · 8 image + audio"
  - "commercial license"
- Creator — $35/mo — badge "Most popular"
  - "2,600 credits"
  - "74 credits/$1"
  - Paralel: "8 video · 32 image + audio"
- Fancy — $95/mo — badge "Best value"
  - "8,550 credits"
  - "90 credits/$1"
  - "unlimited Vanta 3.0"
  - "unlimited parallel generations"
  - "priority queue"
  - "early access from $440/mo"
  - Slider jumlah bulanan: 8.6k–79k credits, $95–$880 (slider mengubah jumlah credits dan harga bulanan Fancy).
- Daftar fitur tiap kartu berupa checkmark/X (isi tiap baris fitur di luar yang tercatat di atas TIDAK tercatat verbatim — lihat section 12).
- Harga tahunan (dari tabel COMPARE PLANS, setelah −20%): $8 / $28 / $76–$704. Artinya setara bulanan saat Yearly: Starter $8, Creator $28, Fancy $76 (dasar) sampai $704 (ujung slider).

### 7.6 Pricing — kalkulator "FIND YOUR PLAN"
- Judul (verbatim): "FIND YOUR PLAN"
- Chip use-case (berurutan): "Social content" / "Product ads" / "Short films" / "UGC ads" / "Product photos" / "YouTube" / "Storyboards" / "Exploring".
- Slider Videos dan slider Images, masing-masing dengan model picker (model video dan model gambar yang bisa dipilih).
- Checkbox (verbatim): "Leave room for extra takes" — menambahkan +25% ke estimasi.
- Hasil teramati saat observasi: estimasi "2,005 credits" dan rekomendasi "Creator" $35/mo.
- Model interaksi: slider + checkbox mengubah estimasi dan rekomendasi secara interaktif. Pemetaan chip use-case ke angka (apakah chip mengubah slider/estimasi) TIDAK terobservasi — lihat section 12.

### 7.7 Pricing — Enterprise Custom
- Judul: "Enterprise" + "Custom" (harga Custom).
- Provider yang disebut (verbatim): Northwind, OpenMind Labs, Kestrel, MetricFlow Craft, Grove, Seedline.
- "dedicated support".
- Detail lain (fitur, CTA, harga) TIDAK tercatat — lihat section 12.

### 7.8 Pricing — tabel COMPARE PLANS
- Judul (verbatim): "COMPARE PLANS"
- Harga tahunan (setelah −20%): $8 / $28 / $76–$704.
- Baris perbandingan lain TIDAK tercatat verbatim — lihat section 12.

### 7.9 Pricing — tabel "WHAT YOUR MONTHLY CREDITS MAKE"
- Judul (verbatim): "WHAT YOUR MONTHLY CREDITS MAKE"
- Baris teramati (per model):
  - "Seedline 2.5 720p 5s" = 122 credits
  - "Nano Pear 2" = 7 credits
- Baris model lain TIDAK tercatat — lihat section 12.

### 7.10 Pricing — CREDIT PACKS
- Judul (verbatim): "CREDIT PACKS"
- Rentang teramati: $25–$1,000 untuk 1,500–66,000 credits.
- Tingkat pack di antaranya TIDAK tercatat — lihat section 12.

### 7.11 Pricing — ONE-TIME TOP UP
- Judul (verbatim): "ONE-TIME TOP UP"
- Slider: "60 credits per $1" (jumlah dolar digeser → credits = dolar × 60).
- Rentang slider TIDAK tercatat — lihat section 12.

### 7.12 Pricing — FAQ
- FAQ 11 pertanyaan. Pertanyaan dan jawaban TIDAK tercatat verbatim — lihat section 12.
- Catatan (verbatim): "Last updated: October 28, 2026"

### 7.13 Footer (homepage dan pricing)
- Kolom: Product / Developers / Company / Resources.
- Tautan footer yang tercatat: Video Apps, Image Apps, Audio Apps, MetricFlow Craft MCP, Chat App, iOS, Pricing, Enterprise, API Club, Enterprise API, Research, Blog, Experiments, Contact, Referral, Help, Support, Terms, Privacy, Cookies, DMCA.
- Tautan sosial: ADA ("social links") — platform dan URL-nya TIDAK tercatat.
- Baris copyright (verbatim): "©2026 MetricFlow Craft" (format persis spasi/tahun sesuai catatan: "©2026 MetricFlow Craft").
- Pemetaan tautan ke kolom (tautan mana di kolom mana) TIDAK tercatat — lihat section 12.

### 7.14 Halaman produk AI Video
- Hanya label nav "AI Video" yang terobservasi. Judul halaman, hero, teks, galeri, dan CTA halaman ini TIDAK tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Toggle Monthly / Yearly (Save 20%): mengganti harga plan bulanan menjadi setara tahunan (−20%): Starter $10 → $8, Creator $35 → $28, Fancy $95 → $76 (dasar) sampai $880 → $704 (ujung slider). Free tetap $0.
- Slider Fancy: menggeser jumlah credits bulanan 8.6k–79k dan harga $95–$880 (mode Monthly; mode Yearly $76–$704).
- Kalkulator "FIND YOUR PLAN": chip use-case (pilihan), slider Videos/Images + model picker, checkbox "Leave room for extra takes" +25%, estimasi credits dan rekomendasi plan berubah mengikuti input. Snapshot teramati: 2,005 credits → Creator $35/mo.
- Animasi reveal huruf staggered pada "PRICING": huruf muncul berurutan; keadaan akhir kata lengkap "PRICING". JANGAN bekukan frame tengah animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Reveal huruf staggered "PRICING" | load | Huruf muncul berurutan di halaman Pricing; tertangkap di tengah animasi di screenshot; keadaan akhir kata lengkap "PRICING" | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Toggle Monthly/Yearly (Save 20%) | klik | Harga plan berubah ke setara tahunan minus 20%: Starter $10 ke $8, Creator $35 ke $28, Fancy $95 ke $76; Free tetap $0 | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Slider Fancy | drag | Geseran mengubah jumlah credits bulanan 8.6k–79k dan harga $95–$880 (mode Monthly; mode Yearly $76–$704) | tidak tercatat | Terverifikasi (sumber: riset) |
| 4 | Kalkulator "FIND YOUR PLAN" | klik | Estimasi credits dan rekomendasi plan berubah mengikuti input; snapshot teramati: 2,005 credits ke Creator $35/mo | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Video "MADE WITH MetricFlow Craft" (14 video komunitas) | load | Ke-14 video dilaporkan halaman sebagai Video "Unable to play media." [disabled], dengan tombol "Unmute" — video komunitas yang diklaim tidak main di browser ini | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 28) |
| 6 | Load homepage + hero foto diam | load | Termuat seketika dengan hero gelap sudah ter-render; tidak ada preloader yang terlihat; satu gambar hero masih pending di screenshot pertama dan selesai dalam 5 detik; bisa dipakai seketika; tidak ada gerakan kontinu dalam 5 detik saat rest — hero adalah foto diam (wanita dengan bulu hijau), bukan video | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 7 | Kartu pengumuman "SEEDLINE" muncul tertunda, fixed saat scroll | load + scroll | Kartu "Try Seedline 2.5 on MetricFlow Craft" muncul di kanan atas setelah ~5–10 detik, tampaknya dengan delay; kartu fixed dan mengikuti scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 8 | Dismiss kartu pengumuman Seedline | klik (X) | Klik X menghapus kartu seketika (hilang di screenshot berikutnya) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 9 | Headline auto-rotate "AN APP FOR …" | otomatis | Heading section berubah dari "AN APP FOR EVERY IDEA" menjadi "AN APP FOR PRODUCT SHOTS" dengan subtext yang sama ("Designed to be intuitive, not overwhelming."), mengindikasikan headline auto-rotate melalui nama-nama app; interval rotasi tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 10 | Sticky pill nav + section muncul saat masuk view | scroll | Pill nav hitam sticky tetap di atas sepanjang scroll; section ("AN APP FOR EVERY IDEA", "Where creativity goes to work", "MADE WITH MetricFlow Craft") muncul saat masuk tampilan; tidak ada animasi mid-reveal yang tertangkap, dan tidak ada section pinned atau parallax yang teramati | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 11 | Hover "TRY MetricFlow Craft" | hover | Tidak ada perubahan terlihat (pill putih, teks hitam, tidak berubah) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 12 | Klik "Show AI Video menu" (chevron di samping "AI Video") | klik | Tidak ada yang terlihat berubah — menu tetap [collapsed] dan tidak ada dropdown yang muncul di screenshot berikutnya; ini observasi terverifikasi bahwa klik tidak melakukan apa-apa yang terlihat, BUKAN klaim menu rusak | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 13 | Preview kartu app di kanan "AN APP FOR PRODUCT SHOTS" | load | Kartu putih kosong dengan ikon play — preview tidak termuat | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 28) |
| 14 | Menu AI Video / AI Image / AI Audio membuka + isi dropdown | klik / hover | Klik "Show AI Video menu" tidak menghasilkan dropdown (baris 12); menu AI Image / AI Audio belum diklik; isi dropdown belum terobservasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover dan klik tiap menu dropdown, catat apakah terbuka dan isinya |
| 15 | Efek "Pause workflow previews" / "Pause motion" | klik | Efek kedua kontrol ini belum terobservasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap kontrol, catat apa yang berhenti/berubah |
| 16 | Pemutaran video apa pun / tombol "Unmute" | klik | Tidak ada video yang main di browser observasi (baris 5); efek "Unmute" belum terobservasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di browser yang bisa memutar video: catat autoplay, play/pause, dan efek Unmute |
| 17 | Tujuan "Try MetricFlow Craft" / "Login" | klik | Destinasi kedua tombol belum terobservasi (tidak diklik) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik dan catat destinasi tiap tombol |
- Kartu pengumuman hero: "New Flowframes 2.0 — Real motion for your images" + garis metalik vertikal + pill "TRY NOW".
- Dropdown nav (AI Video / AI Image / AI Audio): isi anak TIDAK terekspos di DOM homepage — model interaksi dropdown (hover/klik) TIDAK terobservasi.
- "TRY MetricFlow Craft" / "Try MetricFlow Craft" → signup eksternal https://metricflowcraft.example "Login" → https://metricflowcraft.example Jangan bangun aplikasi gated.
- Promo sensitif waktu: "Unlimited Vanta 3.0 this week" — nilai snapshot saat observasi 22 Nov 2026, bukan live.
- State komponen: loading/empty/error/hover state TIDAK terobservasi — lihat section 12.
- Filter/sort/search, pagination, "load more", accordion: TIDAK tercatat ada di situs ini — jangan ditambah.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman yang diamati.
- Alur yang ada: klik "Pricing" di nav → halaman pricing (catatan: klik nav Pricing TIDAK bernavigasi di sesi observasi; halaman dicapai langsung via URL); klik "Login" → https://metricflowcraft.example (eksternal, gated); klik "Try MetricFlow Craft" / "TRY MetricFlow Craft" → https://metricflowcraft.example (eksternal, gated); klik "TRY NOW" → tujuan TIDAK terverifikasi (lihat section 12).
- Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat di research/Fase 0 untuk situs ini. Layout desktop/tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari satu ukuran layar. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage/pricing yang teramati (tidak ada form kontak, pencarian, signup newsletter, form login di halaman marketing).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle gelap/terang.
- Tidak ada peta, 3D, atau embed YouTube/Instagram di homepage.
- Tidak ada audio di homepage.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada harga/stok live — harga plan adalah snapshot observasi 22 Nov 2026.

## 12. YANG BELUM PASTI
- Logo: bentuk, teks, dan posisi logo TIDAK tercatat di research maupun Fase 0. Jangan dikarang — di replika, pakai kata "MetricFlow Craft" sebagai wordmark teks netral dan catat sebagai perbedaan.
- Section homepage di bawah hero (urutan, judul, isi galeri contoh video/gambar AI, jumlah item, caption): TIDAK tercatat. Galeri di replika hanya panel pengganti dan dicatat sebagai perbedaan.
- Subhead hero lengkap: hanya tercatat "Create anything your brain can imagine…" (dengan elipsis di catatan) — kalimat lengkap TIDAK terverifikasi.
- Isi dropdown AI Video / AI Image / AI Audio: tertutup/tidak terekspos di DOM homepage — tautan anak dan URL halaman produk TIDAK terverifikasi.
- URL Enterprise dan Resources: TIDAK terverifikasi dari homepage — jangan dikarang.
- Tujuan klik "TRY NOW" (kartu pengumuman): TIDAK terverifikasi.
- Radius kartu, bayangan, padding, lebar container, jarak antar-section: TIDAK tercatat — perkiraan build, dicatat sebagai perbedaan.
- Daftar fitur checkmark/X tiap kartu plan di luar butir §7.5: TIDAK tercatat verbatim.
- Baris tabel COMPARE PLANS selain harga tahunan $8/$28/$76–$704: TIDAK tercatat.
- Baris tabel "WHAT YOUR MONTHLY CREDITS MAKE" selain Seedline 2.5 720p 5s = 122 credits dan Nano Pear 2 = 7 credits: TIDAK tercatat.
- Tingkat CREDIT PACKS di antara $25/1,500 credits dan $1,000/66,000 credits: TIDAK tercatat.
- Rentang slider ONE-TIME TOP UP: TIDAK tercatat.
- 11 pertanyaan dan jawaban FAQ: TIDAK tercatat verbatim — di replika FAQ ditandai belum terekam, jangan dikarang.
- Pemetaan tautan footer ke kolom Product/Developers/Company/Resources dan platform/URL tautan sosial: TIDAK tercatat.
- Pemetaan chip use-case kalkulator ke angka (apakah chip mengubah estimasi): TIDAK terobservasi — di replika chip hanya mengubah status aktif.
- Model picker kalkulator: model dan biaya per model selain Seedline 2.5 (122 credits) dan Nano Pear 2 (7 credits) TIDAK tercatat — di replika picker hanya memakai dua model terobservasi itu; biaya model lain tidak dikarang.
- Nilai default slider kalkulator saat observasi (jumlah Videos/Images yang menghasilkan 2,005 credits): TIDAK tercatat — snapshot 2,005 credits dipakai sebagai nilai awal tampilan kalkulator di replika, dengan model perhitungan yang didokumentasikan di laporan verifikasi.
- KONFLIK CATATAN: Fase 0 menulis hero "fotografis terang/beige" sementara research Fase 1 mencatat hero hampir hitam ~#1A1A1A. Spesifikasi ini mengikuti research Fase 1 (dan penugasan). Perlu cek ulang di situs asli.
- KONFLIK 23 Nov 2026 (observasi live batch 28): klaim hero/galeri berupa video DIBANTAH — hero adalah foto diam (wanita dengan bulu hijau), bukan video; ke-14 video "MADE WITH MetricFlow Craft" dilaporkan "Unable to play media." [disabled] dan tidak main di browser observasi; preview kartu app di kanan "AN APP FOR PRODUCT SHOTS" berupa kartu putih kosong dengan ikon play (preview tidak termuat). Lihat §8A baris 5, 6, 13.
- Halaman di balik login/paywall: aplikasi metricflowcraft.example gated — isi di dalamnya tidak bisa direplikasi; hanya tampilan luar.
- Konten dinamis: promo "Unlimited Vanta 3.0 this week" sensitif waktu — snapshot 22 Nov 2026.
- Foto/video berhak cipta: semua output video/gambar AI di hero dan galeri tidak bisa disalin mentah — replika memakai pengganti (panel gradien + label) dan mencatatnya sebagai perbedaan.
- Layout tablet/mobile: belum terverifikasi.
