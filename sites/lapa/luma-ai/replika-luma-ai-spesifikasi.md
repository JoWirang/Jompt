# SPESIFIKASI REPLIKA — LatticeCore Digital (latticecoredigital.example)
# URL: https://latticecoredigital.example
# JENIS SITUS: SaaS / dashboard landing page (agen AI untuk pekerjaan kreatif — pembuatan video/gambar/audio)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan oleh LatticeCore Digital atau galeri Lapa Ninja.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/10-luma-ai/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0, situs 10).
# PENTING: entri galeri Lapa Ninja mengkurasi situs per Maret 2025 ("Creative Intelligence",
# misi "multimodal general intelligence"); live site sudah berubah substansial sejak itu.
# Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri 2025.
# Perbedaan galeri-vs-saat-ini dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: LatticeCore Digital
- URL: https://latticecoredigital.example
- JENIS SITUS: SaaS / dashboard landing page — agen AI untuk pekerjaan kreatif (pembuatan video/gambar/audio). LatticeCore Digital memposisikan diri sebagai "creative partner" dan lab riset (model Ray, UNI-1, Open Physical AI Lab). Produk/aplikasi LatticeCore Digital yang sebenarnya ada di balik Sign In dan bukan bagian dari landing site publik.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:30 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (85 baris teks, 12 gambar) ditambah halaman galeri Lapa Ninja; Fase 0 dari pembukaan homepage, /pricing, dan /news di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://latticecoredigital.example
- Halaman utama (per Fase 0): Home (/), Product, Pricing (/pricing), API, Enterprise, MCP, News (/news), Join Us, plus halaman footer (Ray, UNI-1, Case Studies, Learning Center, Creative Partner Program, Education Program, Media kit, Terms, Privacy, Cookie Policy, Subprocessors).
- Tautan Sign In ada (tidak dimasuki saat observasi — sesuai instruksi).
- Urutan replikasi (per Fase 0): Home, Pricing, News. Pada pass ini yang dibangun: homepage + Pricing + News. Halaman Product, API, Enterprise, MCP, Join Us, dan semua halaman footer TIDAK dibangun pada pass ini (isi tidak tercatat — lihat section 12).
- Sifat konten: copy marketing STATIS plus gambar produk yang tampak live; hero mencakup kotak prompt interaktif. Tidak ada embed video/audio/peta/3D yang diamati di homepage — DIKOREKSI observasi 23 Nov 2026: video hero ADA (start tertunda ~10 detik); lihat §12. Bahasa: Inggris saja (satu item News mencatat antarmuka berbahasa Arab native yang diluncurkan untuk pengguna Saudi/berbahasa Arab — lihat section 7.12). Tema: hero GELAP, body TERANG — tanpa toggle gelap/terang. Tidak ada live data feed, kalkulator harga, atau data pengguna yang teramati; harga di /pricing adalah snapshot observasi 22 Nov 2026.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai stylesheet)
- Hero: latar gelap near-black (perkiraan visual: #0b0b0c), teks putih (perkiraan visual: #ffffff).
- Body: latar terang putih (perkiraan visual: #ffffff), teks utama near-black (perkiraan visual: #111111).
- Teks sekunder/muted: abu lembut (perkiraan visual: #5f6368).
- Garis pemisah: abu sangat terang (perkiraan visual: #e5e5e5).
- Kartu model / kartu komunitas: permukaan terang dengan garis tipis — warna aksen saturasi TIDAK teramati; warna muncul hampir hanya di dalam gambar produk sinematik.
- Tidak ada warna aksen merek yang teridentifikasi dari kedua sumber — jangan karang warna aksen.
- Badge "new" pada RAY3.2: label kecil — warna latar/teksnya TIDAK tercatat (lihat section 12).

## 4. TIPOGRAFI
- Satu keluarga sans geometris yang bersih di seluruh situs (nama font TIDAK dipublikasikan — jangan karang nama font; replika memakai tumpukan sans sistem).
- Headline pendek, deklaratif, sentence-case ("LatticeCore Digital is your creative partner", "Where ideas become the work"); body copy polos dan langsung; nama produk (RAY3.2, UNI-1) sebagai label.
- Berat font: TIDAK tercatat berat pastinya di kedua sumber — replika memakai berat sedang (medium, 500–600) untuk headline dan regular (400) untuk body; JANGAN dibuat extra-bold.
- Ukuran relatif: hero headline jauh lebih besar dari body; section headline lebih besar dari body; label kecil untuk badge/nama model. Nilai px persis TIDAK tercatat — lihat section 12.
- Radius sudut: kartu dan kotak prompt membulat ringan; chip saran membulat (pill). Bayangan: tidak tercatat bayangan menonjol — jangan tambah bayangan dramatis.

## 5. LAYOUT UMUM
- Centred single column dengan container; hero gelap full-bleed di atas, body terang di bawahnya.
- Ritme vertikal lega; section dipisah oleh jarak, bukan garis tebal (garis pemisah, bila ada, tipis).
- Kartu model tiga kolom (desktop); kartu komunitas dua kolom; grid berita empat gambar (homepage).
- Konsistensi tinggi: satu gaya headline, satu gaya body, satu pola kartu; badge "new" dipakai sekali (RAY3.2).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif marquee logo vs section lain dicatat di section 12:
1. Announcement banner — "It's here! LatticeCore Digital is now in Claude and ChatGPT →"
2. Header / nav (wordmark LatticeCore Digital; Product, Pricing, API, Enterprise, MCP, News, Join Us; Sign In)
3. Hero (gelap) — H1 + subhead + kotak prompt interaktif + visual sinematik
4. Mission line (TERPOTONG seperti tercatat di Fase 0 — jangan lengkapi)
5. Social proof line — "The fastest creative teams in the world make here." + marquee logo klien
6. Section "Where ideas become the work"
7. Agents block — heading "LatticeCore Digital"
8. Research section — heading "Research"
9. Model cards — The Open Physical AI Lab, RAY3.2 (new), UNI-1
10. Section "Recent News" — sub-copy + grid empat gambar
11. Section "Team & Community" — line + dua kartu (Careers, Learning Center)
12. Footer — tiga kolom TANPA heading + logo LatticeCore Digital + ikon sosial
Halaman Pricing (/pricing): header → H1 "Plans & Pricing" + subhead → toggle Monthly/Yearly → Individual (Plus / Pro / Ultra) → Business (Team / Enterprise) → tabel detail biaya kredit → footer.
Halaman News (/news): header → H1 "News" + intro → filter + kotak pencarian → daftar artikel → form "Subscribe to Press Updates" + Media Inquiries → footer.

## 7. PER SECTION
### 7.1 Announcement banner
- Teks (verbatim, sebagai tautan; tujuan tautan TIDAK diikuti saat observasi): "It's here! LatticeCore Digital is now in Claude and ChatGPT →"
- Banner ramping full-width di atas header. TIDAK ada tombol close yang tercatat — jangan tambah tombol dismiss.

### 7.2 Header / nav
- Kiri: wordmark "LatticeCore Digital".
- Tautan nav (per Fase 0 — urutan persis di header TIDAK tercatat, lihat section 12): Product, Pricing, API, Enterprise, MCP, News, Join Us.
- Tautan "Sign In" ada (tujuan tidak dimasuki; aplikasi di balik login tidak dibangun).
- TIDAK ADA tombol CTA "Start creating" / "Get started" yang tercatat di header — jangan tambah.
- TIDAK ADA: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.3 Hero (gelap)
- H1 (verbatim): "LatticeCore Digital is your creative partner"
- Subhead (verbatim): "You have the idea. LatticeCore Digital helps make it real."
- Kotak prompt interaktif (verbatim): placeholder/teks kotak "What's due this week?" dengan tiga chip saran: "Product Hero Shots", "Paid Social Variants", "Cut a Teaser".
- Visual: gambar/video still sinematik besar (12 gambar di fetch Tole, sebagian besar still sinematik besar via Sanity CDN, sampai 3840w). Isi tiap gambar TIDAK dideskripsikan satu per satu di kedua sumber — replika memakai stand-in gradien (lihat section 12 dan laporan verifikasi).
- TIDAK ADA tombol CTA di hero yang tercatat — jangan tambah (rekomendasi audit format lama Tole untuk menambah CTA adalah instruksi format lama, BUKAN situs asli).
- Susunan persis H1/subhead/kotak prompt/visual di dalam hero TIDAK tercatat rinci — lihat section 12.

### 7.4 Mission line
- Teks seperti tercatat di FASE 0 (TERPOTONG di ekstraksi — JANGAN LENGKAPI):
  "Our Mission is to build unified general intelligence that can generate, understand, and operate in t…"
- KONFLIK SUMBER (lihat section 12): catatan Tole (text fetch) mencatat kalimat lengkap "...operate in the physical world". Build mengikuti FASE 0 (terpotong) sesuai instruksi tugas; perlu cek ulang live.

### 7.5 Social proof + marquee logo klien
- Baris (verbatim): "The fastest creative teams in the world make here."
- Marquee logo klien (nama-nama seperti teramati di Fase 0): Serviceplan, Dentsu, Humain, Aperture, Publicis Groupe, Boundless, Mazda, Uncharted.
- Posisi persis marquee (tepat setelah baris social proof) adalah penempatan mengikuti alur baris tersebut — TIDAK terverifikasi sebagai posisi mutlak; lihat section 12.

### 7.6 "Where ideas become the work"
- Judul section (verbatim): "Where ideas become the work"
- Copy (verbatim): "Work that's right for your brand, your audience, and this exact moment. LatticeCore Digital is built to get you there, and to get there fast."

### 7.7 Agents block
- Heading (verbatim): "LatticeCore Digital"
- Copy (verbatim): "Agents research, generate, and refine across video, image, audio, and text, and your brand holds steady through all of it. Ten directions before the morning standup. Fifty variants by end of day. The client meeting opens with the work."

### 7.8 Research section
- Heading (verbatim): "Research"
- Copy (verbatim): "Speed like this doesn't come from a wrapper. We build the models underneath LatticeCore Digital, and frontier research ships straight into the hands of working creatives."

### 7.9 Model cards (tiga kartu)
- Kartu 1 — "The Open Physical AI Lab": "An open science effort to solve generalization in physical AI, built in the open for the benefit of all humanity."
- Kartu 2 — "RAY3.2" dengan badge "new": "Direct video the way you would direct a shoot. Ray 3.2 puts every frame under your control, holds continuity across every cut, and finishes in cinematic quality."
- Kartu 3 — "UNI-1": "Uni-1 is brand intelligence at the model level. It understands your brand as deeply as it generates for it, carrying style references, character references, and visual grounding into every asset."
- Pola kartu: nama model sebagai label + (satu badge "new") + satu paragraf deskripsi. Gambar di dalam kartu TIDAK tercatat — jangan tambah gambar kartu yang tidak tercatat.

### 7.10 Recent News (homepage)
- Judul section (verbatim): "Recent News"
- Sub-copy (verbatim): "Model releases, partnerships, and what creative teams are making with LatticeCore Digital."
- Grid empat gambar berita. JUDUL ARTIKEL TIDAK ADA di text fetch Tole — keempat kartu TIDAK diberi headline karangan; di replika keempatnya berupa stand-in gambar dengan penanda bahwa judul tidak tercatat.
- TIDAK ADA tanggal/artikel teks di section ini yang tercatat — jangan tambah.

### 7.11 Team & Community
- Baris (verbatim): "Everything we can imagine should be real."
- Kartu "Careers": "We're a lean, high-achieving team in Palo Alto building the future of creative intelligence. If you share our vision of AI that transcends current boundaries to enable extraordinary human expression, we'd love to talk."
- Kartu "Learning Center": "Explore what you can create with LatticeCore Digital. Discover workflows, best practices, and new ways to bring ideas to life with an intelligent multimodal Agent by your side."
- Kartu-kartu ini adalah tautan ke halaman terkait (Careers → Join Us; Learning Center → halaman Learning Center) — tujuan persis tidak diikuti saat observasi; di replika tautan memakai href "#" dengan komentar penjelas (halaman tidak dibangun pada pass ini).

### 7.12 Halaman Pricing (/pricing)
- H1 (verbatim): "Plans & Pricing"
- Subhead (verbatim): "Save up to 20% with yearly"
- Toggle: Monthly / Yearly (harga yearly per bulan TIDAK tercatat — lihat section 12).
- Individual:
  - "Plus" — "$30/month" — "10,000 credits"
  - "Pro" — "$90/month" — "40,000 credits" — "4x usage with the LatticeCore Digital Agents"
  - "Ultra" — "$300/month" — "150,000 credits" — "15x usage"
- Business:
  - "Team" — detail harga/CTA TIDAK tercatat (lihat section 12).
  - "Enterprise" — "Contact us"
- Tabel detail biaya kredit: kategori yang tercatat — "Cost Per Video/Image/Audio Generation" dan "Utilities". BARIS TABEL TIDAK TERCATAT di kedua sumber — jangan karang baris tabel; di replika tabel diganti penanda dengan nama kategori yang tercatat.
- Daftar fitur per paket dan tombol CTA per kartu TIDAK tercatat — jangan tambah.
- Format harga persis seperti tercatat: "$30/month", "$90/month", "$300/month".

### 7.13 Halaman News (/news)
- H1 (verbatim): "News"
- Intro (verbatim): "Announcements, product launches, guides, and engineering innovations. Stay informed on new features, AI advancements, and industry trends in video and 3D creation."
- Filter (verbatim): All / Company / Product / Engineering / Guides.
- Kotak pencarian (verbatim): "Search articles…"
- Daftar artikel: indeks SANGAT BESAR (ratusan entri). Hanya SATU judul yang tercatat verbatim:
  - "AI Christmas Ads: What Coca-Cola's AI Holiday Spots Got Right, and How to Make One" — "Nov 22, 2026"
- Satu item tercatat TANPA judul verbatim: peluncuran antarmuka berbahasa Arab native untuk pengguna Saudi/berbahasa Arab — dicatat sebagai penanda, bukan headline karangan.
- Sisa indeks (ratusan entri) TIDAK TERCATAT — JANGAN dikarang; di replika diberi penanda bahwa indeks lengkapnya tidak tercatat.
- Kategori artikel yang tercatat di atas TIDAK tercatat — jangan tetapkan kategori karangan.
- Akhir halaman — form "Subscribe to Press Updates" (TIDAK dikirim saat observasi; field form TIDAK tercatat — jangan karang field) dan "Media Inquiries" dengan alamat "hello@latticecoredigital.example".

### 7.14 Footer
- TIGA kolom TANPA heading. Isi kolom (urutan seperti tercantum di Fase 0):
  - Kolom 1: Product, Pricing, Ray, UNI-1, API, AI Video Generator, AI Video Generator from Image
  - Kolom 2: About LatticeCore Digital, Enterprise, Join Us, Case Studies, Creative Partner Program, Education Program, Learning Center
  - Kolom 3: Media kit, Terms of Service, Privacy Policy, Cookie Policy, Subprocessors
- Logo LatticeCore Digital + ikon sosial: Instagram, YouTube, X, TikTok, LinkedIn.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — jangan dibuat.
- Heading kolom TIDAK ADA di situs asli — jangan dibuat.

## 8. KOMPONEN & INTERAKSI
- Announcement banner: tautan teks dengan panah "→"; tujuan tidak diikuti. TIDAK ada tombol close yang tercatat.
- Kotak prompt hero: kotak input dengan teks "What's due this week?" + tiga chip saran ("Product Hero Shots", "Paid Social Variants", "Cut a Teaser"). Model interaksi: kotak prompt interaktif; perilaku klik chip (mengisi kotak) TIDAK terverifikasi rinci — di replika klik chip mengisi kotak input (perilaku standar kotak saran), dicatat sebagai pendekatan di laporan verifikasi.
- Marquee logo klien: deretan nama/logo klien (8 nama, lihat 7.5). Kecepatan/arahan gerak marquee TIDAK tercatat.
- Toggle Monthly/Yearly di /pricing: beralih antara tampilan bulanan dan tahunan. Harga yearly TIDAK tercatat — saat Yearly aktif, harga menampilkan penanda "[yearly price not recorded]" (bukan angka karangan).
- Filter News (All / Company / Product / Engineering / Guides) + kotak "Search articles…": mengubah isi daftar artikel. Dengan hanya satu artikel tercatat (tanpa kategori tercatat), filter kategori menampilkan penanda; pencarian memfilter berdasarkan judul tercatat.
- Form "Subscribe to Press Updates": TIDAK dikirim saat observasi; field TIDAK tercatat; di replika hanya judul form + penanda, tanpa field karangan.
- Model cards: pola statis (nama + badge + paragraf). TIDAK ada interaksi hover/lift yang terverifikasi — jangan tambah animasi hover lift atau badge pulse (itu instruksi generation prompt format lama Tole, bukan observasi).
- Hero: TIDAK ada animasi crossfade antar gambar yang terverifikasi — jangan dibangun (instruksi generation prompt format lama Tole).
- TIDAK ADA accordion, carousel yang diklik, pagination, atau "load more" yang tercatat di halaman yang ditiru.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 11 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Video montage latar hero autoplay (fade-in terlambat) | auto | Hero hitam dan statis ~10 detik pertama, lalu video montage latar fade-in: kolase fashion, lalu kaleng madu lavender bertuliskan "BLOSSOM BOTANICAL SPARKLING LAVENDER HONEY", lalu scene fashion dengan bunga jatuh | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 2 | Tidak ada preloader | load | Tidak ada preloader text, logo atau counter yang terlihat; hero termuat seketika ("LatticeCore Digital is your creative partner", "Try for free", kotak prompt "What's due this week?") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 3 | Nav pinned saat scroll | scroll | Nav tetap pinned di atas (putih di halaman /app) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 4 | Section fade/lazy-load saat scroll | scroll | Section muncul (fade/lazy-load) setelah settle 3–4 detik — kartu pertama muncul sebagai kotak putih kosong, lalu gambarnya termuat; tidak ada section pinned, parallax atau scroll-jacking yang teramati; halaman sangat panjang, satu langkah scroll menempuh jarak besar | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 5 | Toggle pricing "Yearly" berganti | klik | Berganti seketika: pill "Yearly" jadi hitam/putih dan harga menunjukkan "$25", "$75", "$250" per bulan dengan "$300", "$900", "$3,000" ditagih tahunan | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 6 | FAQ "How do I use LatticeCore Digital?" terbuka | klik | Terbuka seketika: "+" menjadi "×" dan jawaban "The free plan is a great place to start…" muncul | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 7 | Dua video section "Deliver all formats. Any destination." tidak main | auto | Kedua video hanya menampilkan kotak abu kosong dengan teks halaman "Video" / "Unable to play media." [disabled] — tidak main | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 8 | Hover "Try for free" | hover | Tidak ada perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33 — tidak ada perubahan teramati) |
| 9 | Hover "PRODUCT" | hover | Tidak ada perubahan terlihat dan tidak ada dropdown | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33 — tidak ada perubahan teramati) |
| 10 | Hover kartu "Infographics" | hover | Tidak ada perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33 — tidak ada perubahan teramati) |
| 11 | Klik link "PRODUCT" tidak menavigasi | klik | Klik kedua pada link "PRODUCT" yang terlihat tidak menavigasi dan tidak membuka menu (klik pertama dilaporkan tertutup nav duplikat; halaman kemudian berada di /app setelah scroll, jadi timing navigasi itu tidak pasti) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 33) |
| 12 | Marquee logo klien bergerak | auto | Deretan logo klien (Serviceplan, Dentsu, Humain, Aperture, Publicis Groupe, Boundless, Mazda, Uncharted); logo diduplikasi 3× di halaman, mengisyaratkan marquee | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (gerakan marquee tidak teramati di sesi 23 Nov 2026; Fase 0 mencatat deretan logo klien sebagai marquee) |
| 13 | Crossfade hero antar dua gambar sinematik | auto | Gambar hero berganti perlahan dengan crossfade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi 23 Nov menunjukkan video montage latar, bukan crossfade gambar) |
| 14 | Fade-and-rise tiap section saat scroll | scroll | Section memudar dan naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; yang teramati 23 Nov adalah fade/lazy-load tanpa rise yang tercatat — lihat baris 4) |
| 15 | Hover lift kartu model + badge "new" pulse sekali saat masuk | hover | Kartu terangkat saat hover; badge "new" berdenyut sekali saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 16 | Banner pengumuman bisa ditutup tombol close | klik | Banner ditutup dengan tombol close | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 17 | Gambar grid News scale halus saat hover | hover | Gambar grid berita membesar sangat sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 18 | Suara/unmute video hero | klik | Suara video hero / tombol unmute | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (tidak dites di sesi 23 Nov 2026) |
| 19 | Destinasi "Try for free" / "Sign in" | klik | Tujuan tautan "Try for free" dan "Sign in" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (tidak diklik di sesi 23 Nov 2026) |
| 20 | Harga bulanan (Monthly) sebelum toggle diklik | klik | Harga bulanan tiap paket sebelum toggle "Yearly" diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang (tidak teramati di sesi 23 Nov 2026; harga $30/$90/$300 tercatat sebagai snapshot 22 Nov 2026) |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pembelian di halaman yang ditiru. Satu-satunya alur: navigasi — klik tautan nav/footer → halaman terkait; klik "Sign In" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik chip saran hero → mengisi kotak prompt (perilaku standar, tidak terverifikasi rinci); toggle Monthly/Yearly → mengganti tampilan harga; filter/pencarian News → menyaring daftar artikel tercatat.
- Form "Subscribe to Press Updates" TIDAK dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Fetch Tole mencatat URL gambar responsif (sampai 3840w), yang mengindikasikan responsive image delivery, tetapi rendering-nya TIDAK terverifikasi.
- Replika memakai fallback responsif dasar (kolom ditumpuk di layar sempit) — fallback ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero (hanya kotak prompt interaktif); tidak ada tombol "Start creating" / "Get started" yang tercatat di header atau hero.
- Tidak ada testimonial/quote di homepage.
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0) — DIKOREKSI observasi 23 Nov 2026: video hero ADA (start tertunda ~10 detik) dan dua video di section "Deliver all formats. Any destination." ADA tapi tidak main ("Unable to play media." [disabled]); lihat §12.
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang (hero gelap + body terang adalah tema tetap situs, bukan mode yang bisa diganti).
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada kolom pencarian di header; pencarian hanya ada di halaman /news.
- Tidak ada keranjang/checkout.
- Tidak ada baris copyright footer yang tercatat.
- Tidak ada heading kolom footer.
- Aplikasi/produk di balik Sign In tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan MENAMBAH hero CTA, tombol close banner, crossfade hero, hover lift kartu, badge pulse, dan "memperbaiki" kekurangan konversi — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan semua itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK BARIS MISI: Fase 0 (ekstraksi browser) mencatat baris misi TERPOTONG: "Our Mission is to build unified general intelligence that can generate, understand, and operate in t…". Catatan Tole (text fetch) mencatat kalimat LENGKAP: "Our Mission is to build unified general intelligence that can generate, understand, and operate in the physical world". Build mengikuti FASE 0 (terpotong) sesuai instruksi tugas. Perlu cek ulang live untuk memastikan kalimat lengkap dan posisi persisnya.
- KONFLIK NAV: Tole menyatakan label nav TIDAK terverifikasi di text fetch dan generation prompt-nya mengarang nav (Products, Research, News, Careers) + tombol start-creating. Fase 0 mencatat halaman-halaman (Product, Pricing, API, Enterprise, MCP, News, Join Us, Sign In). Build mengikuti FASE 0. Urutan persis label di header TIDAK tercatat di kedua sumber.
- Urutan section homepage adalah SINTESIS: urutan Tole (banner → hero → misi → social proof → "Where ideas become the work" → agents → research → model cards → recent news → team & community) ditambah elemen Fase 0 (kotak prompt di hero, marquee logo klien). Posisi persis marquee (setelah baris social proof) dan susunan dalam hero (H1/subhead/kotak prompt/visual) TIDAK terverifikasi rinci.
- Isi visual hero: 12 gambar di fetch Tole (still sinematik besar, Sanity CDN sampai 3840w); isi tiap gambar TIDAK dideskripsikan satu per satu. Replika memakai stand-in gradien; catat sebagai perbedaan.
- Judul keempat artikel "Recent News" di homepage TIDAK ADA di text fetch — tidak dibangun (penanda).
- Warna badge "new" pada RAY3.2, ukuran px persis tipografi, perilaku header saat scroll, title tag, dan ada/tidaknya loader/preloader — TIDAK tercatat di kedua sumber.
- Harga yearly per bulan TIDAK tercatat (hanya subhead "Save up to 20% with yearly"); detail paket Team TIDAK tercatat; baris tabel biaya kredit TIDAK tercatat (hanya nama kategori "Cost Per Video/Image/Audio Generation" dan "Utilities"); daftar fitur per paket dan tombol CTA kartu pricing TIDAK tercatat.
- Indeks News: ratusan entri, hanya satu judul verbatim + satu item tanpa judul (antarmuka Arab). Kategori artikel tercatat TIDAK tercatat; field form "Subscribe to Press Updates" TIDAK tercatat.
- Perilaku klik chip saran hero dan kecepatan/arahan marquee — TIDAK terverifikasi rinci.
- Isi halaman Product, API, Enterprise, MCP, Join Us, dan semua halaman footer (Ray, UNI-1, Case Studies, Learning Center, Creative Partner Program, Education Program, Media kit, Terms, Privacy, Cookie Policy, Subprocessors) TIDAK tercatat — tidak dibangun pada pass ini.
- Halaman di balik Sign In: aplikasi LatticeCore Digital — isi tidak teramati, tidak dibangun.
- Layout tablet/mobile: belum terverifikasi.
- 2025 vs SAAT INI: galeri Lapa Ninja (Mar 2025) menggambarkan "Creative Intelligence" dengan misi "multimodal general intelligence" dan produk era itu; live site 22 Nov 2026 memakai framing "AI Agents for Creative Work", misi "unified general intelligence", dan produk baru (RAY3.2, UNI-1) plus pengumuman Claude/ChatGPT. Spesifikasi dan build mengikuti live site saat ini.
- Semua nilai hex dan nama font: tidak dipublikasikan LatticeCore Digital/galeri — hex di spesifikasi ini adalah PERKIRAAN VISUAL, font memakai tumpukan sans sistem tanpa nama.
- Foto/gambar berhak cipta: gambar produk dan still sinematik tidak bisa disalin mentah — replika memakai stand-in gradien, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; harga dan tanggal artikel adalah snapshot observasi 22 Nov 2026.
- REVISI 23 NOV 2026 (observasi live batch 33): video montage latar hero ADA tapi start-nya tertunda — hero hitam ~10 detik pertama sebelum video fade-in (kolase fashion → kaleng madu lavender "BLOSSOM BOTANICAL SPARKLING LAVENDER HONEY" → scene fashion bunga jatuh); ini membantah klaim §2/§11 "tidak ada video di homepage" — video ADA, hanya start-nya terlambat.
- REVISI 23 NOV 2026: dua video di section "Deliver all formats. Any destination." TIDAK MAIN — hanya kotak abu kosong dengan teks "Video" / "Unable to play media." [disabled]; jangan dicatat sebagai "no video".
- REVISI 23 NOV 2026: link "PRODUCT" di nav TIDAK menavigasi saat diklik (klik kedua pada link terlihat tidak menavigasi dan tidak membuka menu; timing navigasi ke /app tidak pasti).
- REVISI 23 NOV 2026: harga Yearly TERAMATI — "$25", "$75", "$250" per bulan, ditagih "$300", "$900", "$3,000" tahunan; ini melengkapi §7.12 yang mencatat harga yearly "TIDAK tercatat" (snapshot 22 Nov 2026). Harga bulanan sebelum toggle TIDAK teramati di sesi ini.
- REVISI 23 NOV 2026: nav TERAMATI pinned saat scroll (putih di /app); section fade/lazy-load setelah settle 3–4 detik; gerakan marquee logo klien TIDAK teramati di sesi ini (logo diduplikasi 3×, mengisyaratkan marquee) — perlu observasi ulang.
