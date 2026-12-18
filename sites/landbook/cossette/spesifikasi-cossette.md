# SPESIFIKASI REPLIKA — Rule & Space Nine

- URL: https://rulespacenine.example (redirect ke https://rulespacenine.example)
- JENIS SITUS: Situs agensi kreatif — Creative Marketing and Communications Agency (Montreal, Kanada)
- Tanggal observasi: 27 Nov 2026 (11:46–11:47 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Rule & Space Nine
- URL: https://rulespacenine.example → redirect ke https://rulespacenine.example
- Judul tab homepage: "Rule & Space Nine: Creative Marketing and Communications Agency"
- Bahasa: Inggris (dengan kontrol "F R" untuk Prancis).
- Jenis: situs agensi kreatif — portfolio + berita + layanan.

## §2. PETA SITUS

- /en (homepage, tujuan redirect /).
- /pricing — redirect ke homepage /en (routing prefix bahasa; BUKAN 404, BUKAN halaman berbeda).
- /about — redirect ke homepage /en; NAMUN /en/about adalah halaman BERBEDA (H1 "THE AGENCY FOR BRANDS" + "EVOLVING" sebagai wordmark gambar) — dibangun sebagai about.html + anotasi routing.
- /blog — redirect ke homepage /en.
- /contact — redirect ke homepage /en.
- /careers — redirect ke homepage /en (tautan header memakai kata "Career", singular).
- /en/pricing, /en/blog, /en/contact, /en/career(s) TIDAK dibuka observer — TIDAK dibangun sebagai halaman mandiri (redirect ke homepage + anotasi).

## §3. PALET WARNA

- Latar: putih dominan; hero video full-bleed.
- Teks: hitam di atas putih; putih besar di atas video hero.
- Aksen: tombol PLAY kuning cerah (perkiraan #FFD400).
- Header: pill putih bulat dengan bayangan lembut.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 sangat besar, kapital condensed putih, 2 baris ("BUILD YOUR LEGACY").
- H2 section besar, kapital.
- Wordmark "Rule & Space Nine" lowercase bold di header.
- Font: sans-serif condensed untuk headline; sans-serif untuk isi (perkiraan visual).

## §5. LAYOUT UMUM

- Header sticky: pill putih bulat mengambang di tengah atas; kontrol bahasa/aksesibilitas/search di luar pill (kanan).
- Hero video full-bleed dengan overlay teks besar; kartu berita kanan-bawah.
- Section dengan judul besar + strip logo/foto; case study bernomor yang membesar full-bleed saat scroll.
- Footer dengan nav, 6 alamat kantor, sosial, dan tautan legal.

## §6. URUTAN SECTION PER HALAMAN

Homepage (/en):
1. Hero video (H1 "BUILD YOUR LEGACY", tombol PLAY, slider timeline, kartu berita).
2. "What is a legacy?" + strip 8 logo.
3. Services (8) + Industries (13).
4. "Latest News" (3 kartu).
5. Featured work (4 case study bernomor).
6. Manifesto (H3 teks penuh + link "About us").
7. "GIVE A SH*T" (H2 tanpa body copy/tombol).
8. "ONE Rule & Space Nine" + "SINCE 1972" + strip 12 foto.
9. "Latest Achievements" (3 item 2025).
10. Footer.

/en/about: H1 "THE AGENCY FOR BRANDS" + "EVOLVING" (wordmark gambar) + copy agensi + tautan terkait.

## §7. PER SECTION

### Homepage — Hero
- Video full-bleed bergerak (frame berubah antar observasi) — dibangun sebagai panel berlabel (bukan <video>).
- H1: "BUILD YOUR LEGACY" (kapital condensed putih besar, 2 baris).
- Tombol kuning bundar "PLAY" (tidak diklik) + slider timeline "(00:00)" + kontrol "toggle sound" (tidak diklik).
- Kartu kanan-bawah: "10/30/2025" + "Rule & Space Nine Takes the Podium at Strategy's 2025 Agency of the Year".
- TANPA subheading, CTA, harga, atau statistik.

### Homepage — "What is a legacy?"
- H2: "What is a legacy?"
- Copy penuh: "It's big ideas that have stood the test of time. It's work that outlives trends, campaigns that become culture, and brands that people carry with them for decades. For over 50 years, Rule & Space Nine has helped brands build legacies — one bold idea at a time."
- Strip 8 logo berlabel: "Brand 01", "Logo TM", "Logo BRP", "Logo Metro", "Logo Intact", "Brand 05", "Brand 03", "Brand 02" — sebagian nama tidak terbaca sebagai nama merek; dibangun sebagai label apa adanya + anotasi.

### Homepage — Services & Industries
- Services (8): "Brand Strategy", "Creative & Design", "Digital & Technology", "Media", "Content & Social", "Data & Analytics", "PR & Communications", "Experience Design".
- Industries (13): "Retail", "Financial Services", "Telecommunications", "Automotive", "Travel & Tourism", "Health", "Non-profit", "Culture", "Sport", "Fashion", "Food & Beverage", "Real Estate", "Technology".

### Homepage — Latest News
- 3 kartu, TANPA body copy:
  - 11/18/2026 — "The State of AI Heading into 2027: From Exploration to Transformation" — Perspectives — Jean Hugo Filion.
  - 11/12/2026 — "2.4 million passengers by 2030: YQB and Rule & Space Nine reimagine the airport's digital experience" — Work.
  - 11/9/2026 — "POMᴹᴰ wants to induct Montreal's legendary toasted Hot Dog into the hall of fame" — Work.

### Homepage — Featured work
- 4 case study bernomor; tiap case membesar full-bleed saat scroll; TANPA body copy dan statistik:
  1. "Roses FC" — Sport / Fashion.
  2. "Pushing the evolution" — Sport / Technologies.
  3. "Fantasmagorie" — Branding & design / Culture.
  4. "Sorry" — Health / Non-profit.
- CATATAN: video case terdaftar "Unable to play media." di struktur browser, tetapi gambar TER-RENDER di screenshot — dicatat sebagai artefak tampilan browser, bukan kegagalan situs yang terbukti.

### Homepage — Manifesto
- H3 teks penuh: "To build a legend, you need to go beyond the brief. Beyond the expected. Beyond what anyone thought possible. That's what we do — every day, for every client, in every market we serve." + tautan "About us".

### Homepage — "GIVE A SH*T"
- H2: "GIVE A SH*T". TANPA body copy dan tombol.

### Homepage — "ONE Rule & Space Nine" / "SINCE 1972"
- H2: "ONE Rule & Space Nine" dan "SINCE 1972".
- Strip 12 foto berlabel ("APC 0018 2" dst); TANPA body copy.

### Homepage — Latest Achievements
- 3 item 2025:
  - "Grand Prix Craft/Production - CNESST"
  - "Design Agency of the Year (Gold)"
  - "TDC Awards - Type Design"

### Homepage — Footer
- Nav: Work / About / Services / Blog / Career / Contact.
- 6 kantor:
  - Montreal — "525 Viger Avenue West"
  - Québec — "300 Saint-Paul Street"
  - Toronto — "32 Atlantic Avenue"
  - Halifax — "1684 Barrington Street"
  - Vancouver — "1085 Homer Street"
  - Calgary — "Satellite Office" (TANPA alamat)
- Sosial: Facebook / X / Instagram / YouTube / LinkedIn / Behance.
- "Français", "Privacy Notice", "Privacy Policy", "Consent Choices" (tombol tidak diklik).
- TANPA email, telepon, dan copyright line.

### /en/about — halaman berbeda
- H1: "THE AGENCY FOR BRANDS" dengan kata "EVOLVING" sebagai wordmark gambar di tengah (antara "FOR" dan "BRANDS").
- Tab: "About Rule & Space Nine - The Agency for Evolving Brands".
- Copy: "Rule & Space Nine is Canada's largest independent creative agency. For over 50 years, we've helped brands evolve — from strategy to design, from digital to media — building legacies that last."
- Tautan: "Our work", "Our services", "Join us".

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero video bergerak (frame berubah antar observasi) | Load | Frame video hero berubah di antara observasi — video bergerak terverifikasi; tombol PLAY tidak diklik | 6 <video> loop+playsinline terverifikasi, TANPA autoplay; fade-in via class transition-opacity (durasi tidak terukur — CSS gagal diunduh 404) | Terverifikasi |
| 2 | Tombol PLAY memutar video hero | Klik | Tombol PLAY kuning TIDAK diklik — perilaku pemutaran tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 3 | Slider timeline video (00:00) | Klik | Slider timeline terlihat "(00:00)"; tidak digerakkan — posisi/durasi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 4 | Toggle sound video hero | Klik | Kontrol "toggle sound" terlihat; TIDAK diklik — status suara tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Case study membesar full-bleed saat scroll | Scroll | Setiap case study membesar menjadi full-bleed saat di-scroll | Tidak ditiming | Terverifikasi |
| 6 | Kontrol bahasa "F R" mengganti bahasa | Klik | Kontrol "F R" terlihat; TIDAK diklik — halaman Prancis tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol aksesibilitas | Klik | Tombol aksesibilitas terlihat di header; TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol search membuka pencarian | Klik | Tombol search terlihat di header; TIDAK diklik — fungsi pencarian tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol "Consent Choices" membuka panel consent | Klik | Tombol terlihat di footer; TIDAK diklik — panel consent tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / tile collage saat buka sub-path | Load | Capture pertama sempat blank putih; tiap tab sub-path pertama kali hanya menampilkan tile collage (loading state singkat) | Tidak ditiming | Terverifikasi |
| 11 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie dialog atau banner consent yang muncul | Tidak ada | TIDAK ada |
| 12 | Pop-up / modal | Load / Scroll | Tidak ada pop-up atau modal selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Header sticky pill putih; kontrol "F R", aksesibilitas, dan search tidak diklik.
- Video hero bergerak; tombol PLAY, slider timeline, dan toggle sound tidak diklik.
- Case study membesar full-bleed saat scroll.
- Capture pertama sempat blank putih; tiap tab sub-path pertama kali hanya menampilkan tile collage (loading state singkat).
- Tidak ada cookie dialog atau pop-up. Tombol "Consent Choices" tidak diklik.

## §9. ALUR

- Tidak ada form, keranjang, atau checkout yang teramati. Tautan nav, tombol PLAY, dan kontrol header tidak diklik; tujuannya tidak terverifikasi.

## §10. RESPONSIF

- Hanya desktop ~1920×1000 yang diamati. Perilaku tablet/mobile belum terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman /pricing, /blog, /contact, atau /careers mandiri (semuanya redirect ke homepage /en).
- Tidak ada subheading, CTA, harga, atau statistik di hero.
- Tidak ada body copy di kartu berita dan case study.
- Tidak ada cookie dialog, pop-up, atau modal.
- Tidak ada email, nomor telepon, atau copyright line di footer.

## §12. YANG BELUM PASTI

- Isi menu header (Work/About/Services/Blog/Career/Contact) tidak dibuka — tautan dibangun sebagai placeholder ke halaman yang ada + anotasi.
- Nama merek di strip logo sebagian tidak terbaca (label "Brand 01" dst dipakai apa adanya).
- Durasi dan konten penuh video hero tidak terverifikasi (tombol PLAY tidak diklik).
- Teks kecil di dalam foto dan warna/tipografi persis di luar deskripsi visual (putih, teks hitam, tombol PLAY kuning, pill header putih).
