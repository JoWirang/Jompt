# SPESIFIKASI REPLIKA — BriefcaseOps Systems (briefcaseopssystems.example)
# URL (live site): https://briefcaseopssystems.example
# Mobbin: https://briefcaseopssystems.example
# JENIS SITUS: SaaS / web app / dashboard — halaman "BriefcaseOps Systems Library" di dalam dashboard/aplikasi BriefcaseOps Systems API (bukan homepage marketing publik)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site briefcaseopssystems.example). Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, Mobbin batch 1)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi Fase 0, bukan nilai dari
# stylesheet. Tidak ada hex atau nama font yang dipublikasikan BriefcaseOps Systems — catatan Tole sendiri menyatakan
# "no hex codes or font names are published by BriefcaseOps Systems itself on its site". Tidak ada nilai hex/nama font
# dari analisis pihak ketiga yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/08-exa/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0, section 8).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan HOMEPAGE PUBLIK briefcaseopssystems.example (hero,
# logo strip, benchmarks, compliance, scale stats, FAQ, pricing), sedangkan Fase 0 menangkap
# LAYAR DASHBOARD "BriefcaseOps Systems Library" di dalam aplikasi BriefcaseOps Systems. Ini dua halaman yang berbeda.
# Spesifikasi dan build ini mengikuti FASE 0 (capture visual layar dashboard), sesuai aturan Moy:
# konflik dicatat di section 12, build mengikuti Fase 0. Konten homepage dari catatan Tole TIDAK
# dibangun pada pass ini.

---

## 1. IDENTITAS
- Nama situs: BriefcaseOps Systems (BriefcaseOps Systems Labs Inc., dahulu Metaphor Systems)
- URL live site: https://briefcaseopssystems.example
- Mobbin screen: https://briefcaseopssystems.example
- JENIS SITUS: SaaS / web app / dashboard — halaman "BriefcaseOps Systems Library" di dalam dashboard/aplikasi BriefcaseOps Systems API, menampilkan contoh use-case umum untuk BriefcaseOps Systems API. Bukan homepage marketing publik.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site); Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture desktop landscape).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site briefcaseopssystems.example (homepage publik) ditambah review pihak ketiga; Fase 0 dari pembukaan layar Mobbin di browser (capture layar dashboard).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (aplikasi dashboard multi-halaman). Pada pass ini yang dibangun HANYA SATU LAYAR: halaman "BriefcaseOps Systems Library" di dalam dashboard BriefcaseOps Systems.
- Halaman dashboard yang tercantum di sidebar (nama saja — isi tiap halaman TIDAK teramati, tidak dibangun pada pass ini): Home, API Playground, Search, Crawling, Answer, Research, Usage, Billing, API Keys, Team Settings, Websets, Docs, Demos, BriefcaseOps Systems MCP, Give us feedback. Urutan dan label persisnya ada di section 7.1.
- Homepage publik briefcaseopssystems.example (hero "Web search, built for AI agents", logo strip, benchmarks, compliance, scale stats, FAQ, pricing) adalah halaman yang BERBEDA dari layar ini — dideskripsikan di catatan Tole, TIDAK dibangun pada pass ini (lihat section 12).
- Halaman di balik login/paywall: seluruh dashboard BriefcaseOps Systems ada di balik login/akun (API key dibuat di dashboard). Layar ini sendiri adalah tampilan di dalam aplikasi yang sudah login; isi di balik login selain layar yang ter-capture ini tidak teramati dan tidak dibangun.
- Sifat konten: konten STATIS (daftar contoh use-case tetap; sembilan kartu contoh dengan judul, deskripsi, dan badge kategori). Tidak ada live data, harga live, feed, atau counter yang teramati di layar ini. Tidak ada video, audio, peta, 3D, atau embed yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: TERANG (latar putih, teks hitam) — tidak ditemukan toggle gelap/terang di layar ini.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar utama: putih — perkiraan visual #ffffff.
- Teks utama: hitam — perkiraan visual #111111 (teks hitam seperti teramati).
- Teks sekunder (deskripsi kartu, subtitle): abu gelap — perkiraan visual #555555–#666666 (abu seperti teramati; nilai persis tidak tercatat).
- Badge kategori (warna seperti teramati di Fase 0; hex adalah perkiraan visual):
  - "Crawling": hijau — perkiraan visual #16a34a (teks/badge hijau).
  - "Answer": ungu — perkiraan visual #7c3aed (teks/badge ungu).
  - "Search": biru — perkiraan visual #2563eb (teks/badge biru).
- Garis pemisah / border kartu: abu sangat terang — perkiraan visual #e5e5e5 (garis tipis seperti teramati; nilai persis tidak tercatat).
- Penanda item sidebar terpilih ("BriefcaseOps Systems Library"): gaya penandanya TIDAK tercatat rinci di Fase 0 (hanya "(terpilih)") — lihat section 12.
- Tidak ada warna aksen lain yang teramati di layar ini.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh layar. Nama font TIDAK dipublikasikan BriefcaseOps Systems dan TIDAK tercatat di kedua sumber — jangan karang nama font; di replika dipakai system sans-serif stack.
- Heading "BriefcaseOps Systems Library": besar, tebal (bold, teramati) — ukuran relatif paling besar di layar.
- Subtitle "Explore BriefcaseOps Systems for common use cases with BriefcaseOps Systems API": regular, lebih kecil dari heading, abu gelap.
- Item sidebar: regular, kecil — ukuran relatif seragam; item terpilih ("BriefcaseOps Systems Library") tampil berbeda (penanda terpilih, gaya persisnya tidak tercatat — lihat section 12).
- Judul kartu: medium/semi-bold (teramati), hitam.
- Deskripsi kartu: regular, lebih kecil dari judul, abu gelap.
- Badge kategori ("Crawling" / "Answer" / "Search"): teks kecil, berwarna sesuai kategori.
- "Ask ExaBot ↑": teks kecil pada tombol/pill di kanan-bawah.
- Berat font di atas adalah yang teramati dari capture; jangan dibuat extra-bold.
- Radius sudut: kartu tampak bersudut sedikit membulat (radius kecil, teramati) — nilai persis tidak tercatat. Bayangan: tidak ada bayangan kuat yang teramati; kartu tampak datar dengan border tipis.

## 5. LAYOUT UMUM
- Desktop landscape 1440×900, dua kolom: sidebar kiri tetap + area konten utama di kanan.
- Sidebar kiri: lebar perkiraan ~220–260 px (nilai persis tidak tercatat), latar putih, berisi daftar navigasi vertikal dari atas ke bawah.
- Area utama: padding sisi yang lega, latar putih; heading + subtitle di kiri atas area utama; grid kartu 3 kolom × 3 baris di bawahnya.
- Grid kartu: 3 kolom, jarak antar-kartu seragam; kartu berisi judul, deskripsi, dan badge kategori.
- "Ask ExaBot ↑": tombol/pill mengambang di kanan-bawah layar.
- Tidak ada header/top bar terpisah di atas area utama (tidak teramati); tidak ada footer yang terlihat.
- Baris bawah kartu berada di tepi paling bawah capture — tidak ada yang terlihat di bawahnya (lihat section 12).

## 6. URUTAN SECTION PER HALAMAN
Layar "BriefcaseOps Systems Library" (atas ke bawah, kiri ke kanan):
1. Sidebar kiri (daftar navigasi, "BriefcaseOps Systems Library" terpilih)
2. Area utama — heading "BriefcaseOps Systems Library"
3. Area utama — subtitle "Explore BriefcaseOps Systems for common use cases with BriefcaseOps Systems API"
4. Area utama — grid kartu contoh 3×3 (sembilan kartu, urutan di section 7.3)
5. Tombol "Ask ExaBot ↑" (kanan-bawah)

## 7. PER SECTION
### 7.1 Sidebar kiri
- Item sidebar, dalam urutan seperti tercantum di Fase 0 (verbatim):
  - "ASMobbin"
  - "Home"
  - "API Playground"
  - "Search"
  - "Crawling"
  - "Answer"
  - "Research"
  - "Management"
  - "Usage"
  - "Billing"
  - "API Keys"
  - "Team Settings"
  - "Websets"
  - "Learn"
  - "BriefcaseOps Systems Library" (terpilih)
  - "Docs"
  - "Demos"
  - "BriefcaseOps Systems MCP NEW"
  - "Give us feedback"
- "ASMobbin" adalah item paling atas di sidebar seperti tercantum di Fase 0 — bentuk tampilannya (teks saja atau avatar/inisial + nama workspace) TIDAK tercatat rinci; di replika ditampilkan sebagai teks "ASMobbin" (lihat section 12).
- "Management" dan "Learn" tercantum di antara item navigasi — apakah keduanya header grup atau item navigasi biasa TIDAK tercatat (lihat section 12).
- "BriefcaseOps Systems MCP NEW" — "NEW" adalah bagian dari label seperti tercantum di Fase 0 (kemungkinan badge "NEW"; gaya persisnya tidak tercatat).
- Item terpilih: "BriefcaseOps Systems Library" — ditandai terpilih; gaya penanda persisnya (latar abu, teks tebal, garis kiri, atau lainnya) TIDAK tercatat (lihat section 12).
- Tidak ada: kolom pencarian di sidebar, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang.

### 7.2 Heading utama
- Judul (verbatim): "BriefcaseOps Systems Library"
- Subtitle (verbatim): "Explore BriefcaseOps Systems for common use cases with BriefcaseOps Systems API"
- Keduanya rata kiri di atas area utama, di atas grid kartu.

### 7.3 Grid kartu contoh (3×3, sembilan kartu)
- Pola tiap kartu (satu kali, lengkap): judul contoh (satu baris, medium/semi-bold, hitam) + deskripsi satu–dua baris (regular, abu gelap) + badge kategori kecil berwarna ("Crawling" hijau / "Answer" ungu / "Search" biru). Urutan elemen di dalam kartu mengikuti urutan pencantuman di Fase 0: judul / deskripsi / badge.
- Isi tiap kartu (verbatim, dalam urutan tampil):
  1. "Get company web page content and subpages" / "Extract content from About, Pricing, FAQ, Blog, Team, and Press pages" / "Crawling"
  2. "Find recent company news" / "Get the latest information about any company" / "Answer"
  3. "Find company LinkedIn from a website URL" / "Find company LinkedIn pages and their content" / "Search"
  4. "Get company funding and page-wise AI summaries" / "Extract financial information with AI-powered summaries" / "Search"
  5. "Find answers to reasoning-based questions" / "Get explanations for factual and reasoning questions" / "Answer"
  6. "Extract blog post content" / "Extract full content from blogs and articles" / "Crawling"
  7. "Generate structured reports" / "Create detailed reports on complex topics" / "Answer"
  8. "Get 10-K financial report" / "Access official financial documentation of a company" / "Search"
  9. "Find YouTube videos about a company" / "Discover videos related to a specific company" / "Search"
- Tidak ada gambar/foto di dalam kartu seperti teramati (kartu hanya teks + badge).
- Baris bawah kartu (kartu 7–9) berada di tepi paling bawah capture; tidak ada yang terlihat di bawahnya — konten di bawah grid (jika ada) TIDAK teramati (lihat section 12).

### 7.4 "Ask ExaBot ↑"
- Tombol/pill di kanan-bawah layar dengan teks (verbatim): "Ask ExaBot ↑"
- Perilaku kliknya (membuka chat/panel atau lainnya) TIDAK teramati — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Sidebar navigasi: daftar tautan vertikal; satu item terpilih ("BriefcaseOps Systems Library"). Perilaku klik tiap item (navigasi ke halaman dashboard terkait) tidak diamati langsung — halaman-halaman itu tidak dibuka pada pass ini.
- Kartu contoh: grid statis 3×3 seperti teramati. Perilaku klik kartu (membuka detail contoh / playground dengan contoh terisi, atau lainnya) TIDAK teramati — di replika kartu ditampilkan statis, tanpa perilaku klik yang dikarang.
- "Ask ExaBot ↑": tombol/pill kanan-bawah; perilakunya TIDAK teramati — di replika ditampilkan sebagai tombol statis.
- Tidak ada accordion, tab, filter, sort, pencarian, pagination, "load more", atau infinite scroll yang teramati di layar ini.
- Tidak ada animasi transien (scramble/glitch, counter, odometer) yang teramati di layar ini.
- State komponen: empty/no-data, loading, error, dan hover state TIDAK tercatat — tidak dibangun.
- Chrome Mobbin (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian dari layar yang di-capture — TIDAK dibangun. Tidak ada teks layar yang tertutup "See similar" pada layar ini (berbeda dengan layar lain di batch ini) — tidak ada teks yang ditandai belum terverifikasi karena itu.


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
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Satu-satunya alur yang tersirat: navigasi sidebar → halaman dashboard terkait; klik kartu contoh → (perilaku tidak teramati); klik "Ask ExaBot ↑" → (perilaku tidak teramati).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP landscape (capture Mobbin, 1440×900). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Tidak ada perilaku responsif yang teramati di layar ini.

## 11. YANG TIDAK ADA
- Tidak ada header/top bar terpisah di atas area utama; tidak ada logo BriefcaseOps Systems besar, kolom pencarian, atau tombol CTA di area utama.
- Tidak ada footer yang terlihat di layar ini (baris bawah kartu berada di tepi capture).
- Tidak ada form, keranjang, checkout, popup, modal, atau banner cookie yang teramati.
- Tidak ada newsletter signup yang teramati.
- Tidak ada video, audio, peta, penampil 3D, atau embed di layar ini.
- Tidak ada hero, logo strip, benchmarks, compliance block, scale stats, FAQ, atau pricing strip di layar ini — semua itu adalah konten HOMEPAGE PUBLIK dari catatan Tole, bukan isi layar dashboard ini. Replika TIDAK menambahkannya.
- Catatan format lama Tole (bagian "GENERATION PROMPT" di prompt.md-nya) memerintahkan membangun homepage publik lengkap dengan hero, code sample Python, pricing strip, FAQ accordion, animasi count-up, dan "memperbaiki" masalah audit (server-render hero, tambah pricing strip) — itu instruksi format audit lama untuk halaman yang BERBEDA, BUKAN layar yang di-capture di Fase 0. Aturan Moy melarang menambah/mengubah: replika TIDAK membangun homepage itu dan TIDAK menerapkan "perbaikan" audit tersebut. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole mendeskripsikan homepage publik briefcaseopssystems.example — hero (headline "Web search, built for AI agents" — third-party reported, bukan dari fetch), logo strip (Cognition, Cursor, StackAI, AWS, Firefox, HubSpot, Browserbase, Revolut, Legora, 11x, Groq), benchmarks ("BriefcaseOps Systems leads across benchmarks"), compliance (SOC 2 Type II, GDPR, CCPA, HIPAA, Zero data retention, Enterprise agreements), scale stats ("100 BILLION", "2 TRILLION", "1500 QUADRILLION"), FAQ (5 Q&A), pricing (Search $4–$7 per 1,000; Deep Search $12; Contents $1; Answer $5; Monitors $2; Agent $0.012–$1.00; $10 credits/bulan + $10 onboarding bonus). Fase 0 menangkap layar dashboard "BriefcaseOps Systems Library" yang sama sekali berbeda. Build mengikuti Fase 0 (capture visual). Konten homepage Tole TIDAK dibangun pada pass ini; perlu diputuskan apakah homepage itu dikerjakan sebagai layar terpisah. Harga/angka homepage di atas adalah snapshot observasi 22 Nov 2026 (dan sebagian third-party reported, bukan dari live page itu sendiri) — bukan nilai live.
- Baris bawah kartu (kartu 7–9) berada di tepi paling bawah capture; tidak ada yang terlihat di bawahnya — apakah ada konten di bawah grid (footer, kartu tambahan, pagination) TIDAK teramati. Di replika, grid berakhir di kartu ke-9 tanpa tambahan apa pun.
- Gaya penanda item sidebar terpilih ("BriefcaseOps Systems Library") TIDAK tercatat rinci — replika memakai latar abu sangat terang + teks semi-bold sebagai pendekatan, bukan hasil observasi.
- "ASMobbin" di puncak sidebar: bentuk tampilannya (teks saja vs avatar/inisial + nama) TIDAK tercatat rinci; di replika ditampilkan sebagai teks.
- "Management" dan "Learn": apakah header grup section atau item navigasi biasa TIDAK tercatat; di replika ditampilkan sebagai item teks biasa dalam urutan tercantum.
- "BriefcaseOps Systems MCP NEW": gaya badge "NEW" (warna, bentuk) TIDAK tercatat; di replika "NEW" ditampilkan sebagai teks kecil setelah label.
- Urutan elemen di dalam kartu (judul / deskripsi / badge) mengikuti urutan pencantuman Fase 0; posisi badge persisnya (di bawah deskripsi vs di sudut kartu) TIDAK tercatat rinci.
- Perilaku klik kartu contoh dan tombol "Ask ExaBot ↑" TIDAK teramati — tidak dibangun sebagai interaksi berfungsi.
- Lebar sidebar persis, padding area utama, ukuran font persis, dan radius sudut kartu TIDAK tercatat dengan angka — replika memakai nilai pendekatan yang paling dekat dengan capture.
- Semua nilai hex: perkiraan visual dari deskripsi Fase 0 (latar putih, teks hitam, badge hijau/ungu/biru) — bukan dari stylesheet; tidak ada hex yang dipublikasikan BriefcaseOps Systems.
- Nama font: tidak dipublikasikan BriefcaseOps Systems, tidak tercatat — replika memakai system sans-serif stack.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman dashboard lain di sidebar (Home, API Playground, Search, Crawling, Answer, Research, Usage, Billing, API Keys, Team Settings, Websets, Docs, Demos, BriefcaseOps Systems MCP): isi TIDAK teramati, tidak dibangun pada pass ini.
- Halaman di balik login/paywall: dashboard BriefcaseOps Systems di balik login — isi selain layar ini tidak teramati, tidak dibangun.
- Foto/gambar berhak cipta: tidak ada foto/gambar di layar ini yang perlu diganti — kartu hanya teks + badge; tidak ada stand-in yang dipakai.
