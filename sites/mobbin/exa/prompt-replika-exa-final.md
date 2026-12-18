# PROMPT FINAL — REPLIKA 1:1 BriefcaseOps Systems (briefcaseopssystems.example)
# URL (live site): https://briefcaseopssystems.example
# Mobbin: https://briefcaseopssystems.example
# JENIS SITUS: SaaS / web app / dashboard — halaman "BriefcaseOps Systems Library" di dalam dashboard/aplikasi BriefcaseOps Systems API
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site) | Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari deskripsi Fase 0, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan BriefcaseOps Systems.
# Spesifikasi lengkap: replika-exa-spesifikasi.md. Laporan perbedaan:
# replika-exa-laporan-beda.md. Replika hasil build: BriefcaseOps Systems/index.html (satu layar).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE PUBLIK briefcaseopssystems.example,
# sedangkan Fase 0 menangkap LAYAR DASHBOARD "BriefcaseOps Systems Library". Ini dua halaman yang
# berbeda. Prompt ini mereplikasi LAYAR DASHBOARD (Fase 0), BUKAN homepage. Konten
# homepage Tole TIDAK dibangun di sini.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang layar
"BriefcaseOps Systems Library" dari dashboard BriefcaseOps Systems API (https://briefcaseopssystems.example) agar SAMA PERSIS 1:1 dengan
layar aslinya — tampilan, teks, warna, layout, dan komponen — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Get company web page content and subpages" tetap begitu.
  "Extract content from About, Pricing, FAQ, Blog, Team, and Press pages" tetap begitu.
  "Ask ExaBot ↑" tetap begitu, termasuk panahnya.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di layar ini — bila ada
  yang tampak janggal, salin apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Get 10-K financial report" tetap "10-K".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN membangun homepage publik
  (hero "Web search, built for AI agents", code sample Python, pricing strip, FAQ
  accordion, animasi count-up) — itu halaman BERBEDA dari catatan Tole, bukan layar ini,
  meskipun generation prompt format lama Tole memerintahkannya. Jangan "memperbaiki"
  apa pun dari audit format lama Tole.
- JANGAN UBAH MODEL INTERAKSI. Kartu contoh aslinya grid statis seperti teramati —
  jangan dibuat accordion, carousel, atau filter yang tidak teramati. Perilaku klik
  kartu dan tombol "Ask ExaBot ↑" tidak teramati — tampilkan statis, jangan dikarang.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar dashboard tetap satu layar; jangan jadikan
  satu halaman marketing panjang, jangan tambah halaman dashboard lain yang isinya
  tidak tercatat.
- JANGAN PINDAH ELEMEN. Sidebar tetap di kiri; heading tetap di kiri atas area utama;
  "Ask ExaBot ↑" tetap di kanan-bawah.
- JANGAN UBAH BERAT FONT. Heading tebal, judul kartu medium/semi-bold, deskripsi regular
  — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati di layar ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Tidak ada foto/gambar di layar ini — kartu hanya
  teks + badge; jangan tambah gambar.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
BriefcaseOps Systems (BriefcaseOps Systems Labs Inc.) — https://briefcaseopssystems.example — SaaS / web app / dashboard: halaman "BriefcaseOps Systems
Library" di dalam dashboard/aplikasi BriefcaseOps Systems API, menampilkan contoh use-case umum untuk
BriefcaseOps Systems API. Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch homepage publik) + Fase 0
22 Nov 2026, 21:20–21:23 WIB (browser, capture layar dashboard).

## 2. PETA SITUS
Multi-page (aplikasi dashboard). Pada pass ini yang dibangun HANYA SATU LAYAR:
"BriefcaseOps Systems Library". Halaman dashboard lain yang tercantum di sidebar (Home, API
Playground, Search, Crawling, Answer, Research, Usage, Billing, API Keys, Team
Settings, Websets, Docs, Demos, BriefcaseOps Systems MCP) isinya TIDAK teramati — tidak dibangun.
Homepage publik briefcaseopssystems.example adalah halaman BERBEDA (konten catatan Tole) — tidak dibangun
di sini. Dashboard ada di balik login; isi di balik login selain layar ini tidak teramati.
Konten STATIS (daftar contoh tetap). Tidak ada video/audio/peta/3D/embed. Bahasa Inggris
saja. Tema TERANG (latar putih, teks hitam); tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar putih #ffffff; teks utama hitam #111111; teks sekunder abu gelap #555555–#666666;
border kartu abu sangat terang #e5e5e5. Badge kategori: "Crawling" hijau #16a34a,
"Answer" ungu #7c3aed, "Search" biru #2563eb (semua hex perkiraan visual).

## 4. TIPOGRAFI
Satu keluarga sans-serif bersih; nama font TIDAK dipublikasikan BriefcaseOps Systems — pakai system
sans-serif stack. Heading "BriefcaseOps Systems Library" besar, tebal; subtitle regular, abu gelap;
item sidebar regular, kecil; judul kartu medium/semi-bold, hitam; deskripsi kartu
regular, lebih kecil, abu gelap; badge teks kecil berwarna sesuai kategori;
"Ask ExaBot ↑" teks kecil. Radius sudut kartu kecil (membulat sedikit); kartu datar
dengan border tipis, tanpa bayangan kuat.

## 5. LAYOUT UMUM
Desktop landscape 1440×900, dua kolom: sidebar kiri tetap (~220–260 px, perkiraan)
+ area utama kanan dengan padding lega. Heading + subtitle di kiri atas area utama;
grid kartu 3 kolom × 3 baris di bawahnya; "Ask ExaBot ↑" mengambang di kanan-bawah.
Tidak ada header/top bar terpisah; tidak ada footer yang terlihat. Baris bawah kartu
berada di tepi paling bawah capture.

## 6. URUTAN SECTION (atas ke bawah, kiri ke kanan)
Sidebar kiri → Heading "BriefcaseOps Systems Library" → Subtitle → Grid kartu 3×3 → Tombol
"Ask ExaBot ↑" (kanan-bawah).

## 7. PER SECTION (teks verbatim)
### Sidebar kiri (urutan persis)
"ASMobbin", "Home", "API Playground", "Search", "Crawling", "Answer", "Research",
"Management", "Usage", "Billing", "API Keys", "Team Settings", "Websets", "Learn",
"BriefcaseOps Systems Library" (terpilih), "Docs", "Demos", "BriefcaseOps Systems MCP NEW", "Give us feedback".

### Heading utama
"BriefcaseOps Systems Library" — "Explore BriefcaseOps Systems for common use cases with BriefcaseOps Systems API"

### Grid kartu contoh (3×3, urutan tampil; pola tiap kartu: judul / deskripsi / badge)
1. "Get company web page content and subpages" / "Extract content from About, Pricing, FAQ, Blog, Team, and Press pages" / "Crawling"
2. "Find recent company news" / "Get the latest information about any company" / "Answer"
3. "Find company LinkedIn from a website URL" / "Find company LinkedIn pages and their content" / "Search"
4. "Get company funding and page-wise AI summaries" / "Extract financial information with AI-powered summaries" / "Search"
5. "Find answers to reasoning-based questions" / "Get explanations for factual and reasoning questions" / "Answer"
6. "Extract blog post content" / "Extract full content from blogs and articles" / "Crawling"
7. "Generate structured reports" / "Create detailed reports on complex topics" / "Answer"
8. "Get 10-K financial report" / "Access official financial documentation of a company" / "Search"
9. "Find YouTube videos about a company" / "Discover videos related to a specific company" / "Search"

### "Ask ExaBot ↑"
Tombol/pill di kanan-bawah layar: "Ask ExaBot ↑"

## 8. KOMPONEN & INTERAKSI
- Sidebar navigasi: daftar tautan vertikal; satu item terpilih ("BriefcaseOps Systems Library").
- Kartu contoh: grid statis 3×3; perilaku klik TIDAK teramati — tampilkan statis.
- "Ask ExaBot ↑": tombol/pill kanan-bawah; perilakunya TIDAK teramati — tampilkan statis.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 10 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Scale numerals count-up | scroll | Angka skala besar menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Live counters tick naik real-time | waktu | Counter live bertambah terus secara real-time | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Code sample mengetik sendiri | load | Contoh kode mengetik sendiri saat load | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Benchmark bars menganimasi ke nilai | scroll | Bar benchmark bergerak ke nilainya saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | FAQ accordion membuka halus | klik | Accordion FAQ membuka dengan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Playground mengembalikan hasil mock + highlight | klik | Input playground menampilkan hasil ranking mock dengan highlight saat submit | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 10 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |

- Tidak ada accordion, tab, filter, sort, pencarian, pagination, "load more", atau infinite scroll di layar ini. State empty/loading/error/hover TIDAK tercatat.
- Chrome Mobbin (Save/Copy, "See similar", rail layar serupa) BUKAN bagian dari layar —
  JANGAN dibangun.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi sidebar (halaman
terkait tidak dibangun) dan klik kartu / "Ask ExaBot ↑" (perilaku tidak teramati).

## 10. RESPONSIF
Diamati hanya di DESKTOP landscape (1440×900). Layout tablet/mobile BELUM TERVERIFIKASI —
jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada header/top bar terpisah di atas area utama; tidak ada logo BriefcaseOps Systems besar, kolom
pencarian, atau tombol CTA di area utama; tidak ada footer yang terlihat; tidak ada form,
keranjang, checkout, popup, modal, banner cookie, newsletter, video, audio, peta,
penampil 3D, atau embed. Tidak ada hero, logo strip, benchmarks, compliance block,
scale stats, FAQ, atau pricing strip di layar ini — semua itu konten homepage publik
dari catatan Tole, BUKAN isi layar dashboard ini; replika TIDAK menambahkannya.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER: catatan Tole mendeskripsikan homepage publik briefcaseopssystems.example (hero "Web search,
  built for AI agents" — third-party reported; logo strip Cognition, Cursor, StackAI, AWS,
  Firefox, HubSpot, Browserbase, Revolut, Legora, 11x, Groq; benchmarks; compliance SOC 2
  Type II, GDPR, CCPA, HIPAA, Zero data retention, Enterprise agreements; scale stats
  "100 BILLION", "2 TRILLION", "1500 QUADRILLION"; FAQ 5 Q&A; pricing Search $4–$7 per
  1,000, Deep Search $12, Contents $1, Answer $5, Monitors $2, Agent $0.012–$1.00, $10
  credits/bulan + $10 onboarding bonus). Fase 0 menangkap layar dashboard "BriefcaseOps Systems
  Library" yang berbeda. Build mengikuti Fase 0; konten homepage TIDAK dibangun di sini.
  Harga/angka homepage adalah snapshot 22 Nov 2026 (sebagian third-party reported),
  bukan nilai live.
- Baris bawah kartu berada di tepi paling bawah capture; konten di bawah grid (jika ada)
  TIDAK teramati.
- Gaya penanda sidebar terpilih, bentuk tampilan "ASMobbin", status "Management"/"Learn"
  (header grup vs item biasa), gaya badge "NEW" pada "BriefcaseOps Systems MCP NEW", posisi badge persis
  di dalam kartu, perilaku klik kartu dan "Ask ExaBot ↑" — TIDAK tercatat rinci; replika
  memakai pendekatan terdekat, bukan hasil observasi.
- Lebar sidebar, padding, ukuran font, radius kartu persis — tidak tercatat dengan angka.
- Semua hex: perkiraan visual; nama font tidak dipublikasikan. Judul halaman (title tag),
  loader/preloader, layout tablet/mobile — tidak tercatat / belum terverifikasi.
- Halaman dashboard lain di sidebar dan isi di balik login selain layar ini — tidak
  teramati, tidak dibangun.
- Tidak ada foto/gambar berhak cipta di layar ini — tidak ada stand-in yang dipakai.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Satu layar: BriefcaseOps Systems/index.html — desktop landscape 1440×900, self-contained (inline CSS+JS),
  tanpa frame ponsel.
- Sidebar kiri + area utama (heading, subtitle, grid kartu 3×3) + tombol "Ask ExaBot ↑"
  kanan-bawah.
- Halaman dashboard lain TIDAK dibangun (isi tidak tercatat); tautan sidebar memakai href
  "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Tidak ada foto berhak cipta di layar ini — tidak ada pengganti yang dipakai.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section
demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-exa-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-exa-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-exa-final.md` — file ini.
4. Replika hasil build: `BriefcaseOps Systems/index.html`.
