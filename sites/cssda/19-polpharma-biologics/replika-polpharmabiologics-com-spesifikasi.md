# SPESIFIKASI REPLIKA — ArcadeNine Two
# URL: https://arcadeninetwo.example
# JENIS SITUS: Company profile / landing page (pengembang & produsen biosimilar global) — multi-page
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2-2026-11-22.md (§9, observasi live Fase 1, 22 Nov 2026)
# dan ~/workspace/replika-website/cssda-fase-0-batch2-2026-11-22.md (§19, Fase 0).
# Award: Website of the Day 3 Nov 2026; skor juri akhir 8.52. Desainer: Studio Lumen, Valdoria. Kategori: Services.

---

## 1. IDENTITAS
- Nama situs: ArcadeNine Two
- URL: https://arcadeninetwo.example
- JENIS SITUS: Company profile / landing page (pengembang & produsen biosimilar global). Multi-page.
- Design Gallery "About": "ArcadeNine Two is a pure-play biosimilar company with an international track record."
- Design Gallery: https://arcadeninetwo.example (URL tercatat seperti itu di research file)
- Award: Website of the Day 3 Nov 2026; skor juri akhir 8.52; public UI 8.63, UX 8.45, INN 8.47 (16 votes). Desainer: Studio Lumen, Valdoria. Kategori: Services. Tags: Animated, Fullscreen, Parallax.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login/paywall.
- Halaman utama (ditiru dulu): Homepage — https://arcadeninetwo.example — hero + tabel pipeline + insights.
- Nav header: Company (dropdown — About us, What we do), Pipeline /pipeline, Partnerships, Insights /insights, Careers, Contact.
- Halaman lain yang terverifikasi ada (dari nav/footer):
  - Pipeline — /pipeline
  - Insights — /insights
  - Partnerships (URL tidak terverifikasi satu per satu)
  - Careers (URL tidak terverifikasi satu per satu)
  - Contact (URL tidak terverifikasi satu per satu)
  - Company — About us, What we do (dropdown; URL tidak terverifikasi satu per satu)
- Footer menambah halaman legal: Cookie center, Terms of use, Imprint, Privacy policy, Cookies policy, Code of conduct, Third-party code of conduct (URL masing-masing tidak terverifikasi; isi halaman-halaman ini tidak terverifikasi).
- Homepage juga menaut ke program pipeline individual dan artikel Insights/berita bertanggal (tautan ada; halaman detail individual TIDAK dibuka dalam observasi ini — lihat §12).
- Hierarki: homepage halaman primer; /pipeline dan /insights halaman sekunder yang ditiru di pass ini; Company/Partnerships/Careers/Contact dan halaman legal belum ditiru.
- Urutan replikasi: homepage, lalu /pipeline, lalu /insights.
- Sifat konten: sebagian besar konten korporat STATIS; kartu Insights/berita bertanggal (2026) dan tabel pipeline mencantumkan 5 program dengan fase pengembangan — yang paling dekat dengan data dinamis, tapi tanpa harga live/stok/feed. Tanpa video, audio, peta, atau 3D di homepage. Inggris saja; tema terang, tanpa toggle. Tanpa login/paywall.

## 3. PALET WARNA (perkiraan visual)
- Hero: gradient teal-hijau gelap — teal gelap di tepi ~#0B3D3A (perkiraan), aqua lebih terang di tengah ~#2E8C84 (perkiraan) — dengan tipe putih ~#FFFFFF dan bentuk gelembung kaca tembus cahaya besar (translucent, putih pucat ~#FFFFFF pada opasitas rendah).
- Tombol "Contact": pill merah kecil ~#D92B2B–#E53935 (perkiraan).
- Section bawah: putih ~#FFFFFF dan aqua sangat pucat ~#EAF6F3 (perkiraan) dengan heading teal gelap ~#0C3B38 (perkiraan).
- Aksen di tabel pipeline: teal yang sama dengan teks status abu ~#6B7A78 (perkiraan).
- Design Gallery capture cocok dengan tampilan live ini.

## 4. TIPOGRAFI
- Display: serif besar, ringan, elegan. Dipakai untuk headline hero "Biosimilarity isn't discovered. It's engineered." dan heading section ("What we do", "The Lifecycle", "Pipeline", "The Team", "Insights").
- Isi: sans kecil, bersih, ringan. Dipakai untuk navigasi dan body copy.
- Label: sans kecil uppercase untuk blok stat.
- Berat font: ringan (light) untuk headline serif dan body sans — teramati. Jangan dibuat bold/heavy.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif ringan yang elegan + sans ringan yang bersih.
- Radius sudut: pill membulat pada navigasi dan tombol Contact; gelembung kaca hero membulat besar. Radius sudut pasti tiap elemen tidak terukur — lihat §12.
- Bayangan: tidak ada bayangan keras yang teramati; gelembung kaca bersifat tembus cahaya.

## 5. LAYOUT UMUM
- Layout: header di atas, hero full-width dengan gradient teal, lalu section-section di atas latar putih/aqua sangat pucat.
- Header: satu baris — logo "ArcadeNine Two" kiri; nav pill dengan styling connected/chain-link; pill merah "Contact" di kanan.
- Lebar maksimum container, padding sisi, dan jarak antar-section: tidak terukur dari catatan observasi — lihat §12. Replika memakai container lebar yang wajar dengan padding sisi yang konsisten; jangan klaim sebagai nilai asli.
- Garis pemisah: tidak ada garis pemisah yang dicatat secara eksplisit; tabel pipeline memakai baris tabel.
- Section dipisah oleh perubahan latar (putih ↔ aqua sangat pucat).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (logo + nav pill + tombol Contact merah)
2. Hero — "Biosimilarity isn't discovered. It's engineered." / "Precision in every molecule." (gradient teal + gelembung kaca)
3. Baris stat (5 blok stat)
4. "What we do" — intro + empat pilar
5. "The Lifecycle" — empat langkah bernomor dengan sub-item
6. "Pipeline" — tabel 5 program + footnote
7. "The Team" — daftar 7 anggota tim
8. "Insights" — daftar 3 artikel/berita bertanggal
9. "Careers" — CTA
10. Footer
Halaman /pipeline: tabel pipeline (kolom dan isi sama seperti di homepage — lihat §7.6); struktur section lain di halaman ini tidak terverifikasi — lihat §12.
Halaman /insights: daftar artikel/berita (isi yang terverifikasi: 3 item di §7.8); struktur section lain di halaman ini tidak terverifikasi — lihat §12.

## 7. PER SECTION
### 7.1 Header (satu baris, semua halaman)
- Kiri: logo — teks "ArcadeNine Two".
- Tengah/kanan: nav pill dengan styling connected/chain-link: Company (dropdown — About us, What we do), Pipeline, Partnerships, Insights, Careers.
- Kanan: pill merah kecil "Contact".
- Catatan: research file bagian layout menulis pill navigasi sebagai "About, Pipeline, Partnerships, Insights, Careers" — sedangkan Fase 0 menulis "Company (dropdown — About us, What we do)". Kedua catatan dipertahankan di sini; konflik dicatat di §12. Replika memakai bentuk Fase 0 (Company dengan dropdown About us / What we do) karena itu yang mencantumkan URL dan struktur dropdown.
- Perilaku header saat scroll (fixed/menyusut/hilang): tidak terverifikasi — lihat §12.

### 7.2 Hero
- Latar: gradient teal-hijau gelap (teal gelap di tepi, aqua lebih terang di tengah) dengan bentuk gelembung kaca tembus cahaya besar.
- Teks, verbatim:
  - Headline serif besar: "Biosimilarity isn't discovered. It's engineered."
  - Sub-teks: "Precision in every molecule."
- Tipe putih di atas gradient.
- Tombol: TIDAK ADA tombol yang dicatat di hero (satu-satunya tombol yang dicatat adalah "Contact" di header).
- Foto vial yang ditampilkan di capture Design Gallery kedua (vial dengan tutup teal) tidak diverifikasi terpisah sebagai visual berbeda dalam scroll live di sesi ini — lihat §12.

### 7.3 Baris stat
- Lima blok stat, label uppercase kecil + nilai, verbatim:
  - "2 — Approved biosimilars"
  - "12+ — Years of ArcadeNine Two expertise"
  - "Global — GMP · FDA · EMA · ICH"
  - "Operating from — Altmoor, Helvaria"
  - "Commercial Reach — EU · US · Emerging markets"
- Perhatian: stat "Operating from — Altmoor, Helvaria" bertentangan dengan footer "Office — Lindhaven, Helvaria" — keduanya dicatat apa adanya seperti di research file; jangan "diperbaiki" menjadi satu lokasi. Lihat §12.

### 7.4 "What we do"
- Heading: "What we do"
- Intro, verbatim: "We turn complex science into dependable medicines. Every step — from molecule to patient — is designed, built and delivered in-house."
- Empat pilar (bernomo 1–4), verbatim:
  - "1 — Cell Line Development — Stable, high-yield cell lines engineered for long-term production."
  - "2 — Process Development — Robust, scalable processes that perform from lab to commercial scale."
  - "3 — Clinical Development — Trial design and execution that prove similarity with confidence."
  - "4 — Commercial Manufacturing — GMP production at scale, with quality built into every batch."

### 7.5 "The Lifecycle"
- Heading: "The Lifecycle"
- Empat langkah bernomor dengan sub-item, verbatim:
  - "1 — From science to structure" — 1.1 "Sequence defined", 1.2 "Structure mapped", 1.3 "Expression tuned"
  - "2 — From structure to process" — 2.1 "Purification locked", 2.2 "Formulation stable", 2.3 "Scale-up validated"
  - "3 — From process to proof" — 3.1 "Trials designed", 3.2 "Similarity demonstrated", 3.3 "Regulators engaged"
  - "4 — From proof to patients" — 4.1 "Approval secured", 4.2 "Launch prepared", 4.3 "Access delivered"

### 7.6 "Pipeline"
- Heading: "Pipeline"
- Tabel dengan kolom: Molecule, Reference product, Indication, Stage, Partners.
- Lima baris, verbatim:
  - "Ranibizumab — Refavio — Ophthalmology — Commercialized* — Orvane / Meridian Pharma / Kalyx / TALVO"
  - "Natalizumab — Neurelle — Neuroimmunology — Commercialized** — Orvane Global"
  - "Vedolizumab — Gastrova — Gastro — Filed — Halden Kabe / Meridian Pharma"
  - "Ocrelizumab — Myelora — Neuroimmunology — In development — TALVO / Meridian Pharma / Lumbra"
  - "Guselkumab — Dermaxa — Immunology — In development — Meridian Pharma"
- Footnote, verbatim:
  - "* First biosimilar of Refavio approved in the EU."
  - "** First biosimilar of Neurelle approved in the EU."
  - "*** In development."
- Perhatian: footnote ketiga "*** In development." tidak memiliki baris tabel yang memakai "***" — dicatat apa adanya seperti di research file; jangan diperbaiki.
- Warna aksen di tabel: teal yang sama dengan teks status abu.
- Homepage menaut ke program pipeline individual — halaman detail program TIDAK dibuka; isi dan URL-nya tidak terverifikasi (lihat §12).

### 7.7 "The Team"
- Heading: "The Team"
- Tujuh anggota, verbatim (nama — jabatan):
  - "Elias Varga — SVP, Business Development & Strategy"
  - "Nora Lindqvist — Chief Scientific Officer"
  - "Owen Marsh — VP, Business Development"
  - "Ines Duarte — Head of Regulatory Affairs"
  - "Clara Weiss — Head of Medical Affairs"
  - "Felix Moreau — Head of Manufacturing"
  - "Adrian Kole — Head of Quality"
- Foto anggota tim, bio, atau tautan detail anggota: tidak terverifikasi — lihat §12.

### 7.8 "Insights"
- Heading: "Insights"
- Tiga artikel/berita bertanggal, verbatim:
  - "09/07/2026 — ArcadeNine Two and Talvo sign licensing agreement for Myelora biosimilar"
  - "03/06/2026 — Northtrial CRO to run Phase 1 trial of ArcadeNine Two' Myelora biosimilar"
  - "22/05/2026 — ArcadeNine Two and Tavern Health sign licensing agreement"
- Format tanggal dipertahankan apa adanya (DD/MM/YYYY). Isi artikel individual TIDAK dibuka — lihat §12.

### 7.9 "Careers"
- Heading: "Careers"
- Teks, verbatim:
  - "Want to build the future of ArcadeNine Two with us?"
  - "Explore open roles"
- "Explore open roles" adalah teks CTA; URL tujuan dan daftar lowongan tidak terverifikasi — lihat §12.

### 7.10 Footer
- Teks, verbatim:
  - "ArcadeNine Two — Global Biosimilar Developer & Manufacturer"
  - "Office — Lindhaven, Helvaria"
  - "hello@arcadeninetwo.example"
  - "Made by Studio Lumen"
- Tautan legal di footer: Cookie center, Terms of use, Imprint, Privacy policy, Cookies policy, Code of conduct, Third-party code of conduct.
- Tautan sosial media di footer: tidak dicatat — lihat §12.
- Baris copyright: tidak dicatat — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Nav pill dengan konektor chain-link (connected styling) — Company (dropdown: About us, What we do), Pipeline, Partnerships, Insights, Careers.
- Tombol Contact merah (pill kecil).
- Hero gelembung kaca: bentuk gelembung kaca tembus cahaya besar di atas gradient teal; hero tampil langsung dengan gradient teal dan gelembung kaca.
- Blok stat (5 blok, label uppercase kecil).
- Empat kartu pilar ("What we do").
- Lifecycle empat langkah dengan sub-item bernomor (1.1–4.3) — semua langkah dan sub-item tampil sekaligus; tidak ada indikasi accordion/carousel di catatan.
- Tabel pipeline (5 kolom × 5 baris + footnote).
- Daftar tim (7 anggota).
- Daftar insights (3 item bertanggal).
- CTA careers.
- Interaksi yang teramati (observasi live 23 Nov 2026, Environment 1): scroll sangat lambat/halus dengan zoom bubble hero (lihat §8A baris 5); pill nav tetap pinned; hover "Company" membuka dropdown; klik "Pipeline" → /pipeline dan "Read more" Natalizumab → /pipeline/natalizumab.
- Animasi: tidak ada gerakan kontinu saat idle (bubble hero diam, tidak ada video autoplay/marquee/counting); stat "2" / "12+" teks statis, bukan counter; tidak ada preloader. Tag Design Gallery "Animated, Fullscreen, Parallax" sebagian terjelaskan oleh zoom bubble yang terikat scroll (§8A baris 5); reveal/parallax section di bawah hero belum teramati — lihat §12.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero tampil saat load (tanpa preloader) | load | Hero sudah terlihat saat load: "Biosimilarity isn't discovered. It's engineered.", "OUR PURPOSE", "We develop, manufacture, and deliver affordable biosimilars — with our partners, for patients worldwide.", "Scroll to explore"; tidak ada teks preloader, logo, atau counter | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 2 | Tidak ada preloader | load | Tidak ada preloader yang muncul — situs termuat seketika dengan hero sudah terlihat; waktu load persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 3 | Grafik hero bubble/blob teal diam saat idle | kontinu (tanpa input) | Dua screenshot berjarak 5 detik identik — bubble/blob teal tidak drift, berputar, atau berubah; tidak ada video autoplay, marquee, atau counting yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 4 | Stat "2" / "12+" teks statis (bukan counter) | load | "2 Approved biosimilars" / "12+ Years of experience" sudah di nilai akhirnya saat tampil dan tidak count up — angka-angka ini teks statis, bukan counter beranimasi | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 5 | Scroll lambat/halus + hero zoom (bubble membesar) | scroll | Scroll halaman normal tetapi sangat lambat/halus — scroll satu halaman pertama timed out (deadline) dan hampir tidak menggerakkan halaman; PageDown bekerja; hero tinggi dan pinned-ish: scroll men-zoom/memperbesar grafik bubble alih-alih langsung menampilkan section berikutnya; section teal "A pure-play biosimilar company, built for high-quality and high-impact ArcadeNine Two." dan stat muncul setelah paging down | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 6 | Pill nav tetap pinned saat scroll | scroll | Pill nav (Company / Pipeline / Partnerships / Insights / Careers / Contact) tetap pinned di atas saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 7 | Dropdown "Company" saat hover | hover | Hover "Company" membuka dropdown-nya seketika: pill "About us" dan "What we do" muncul di bawah nav dengan caret membalik menjadi "^" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 8 | Navigasi klik "Pipeline" dan "Read more" Natalizumab | klik | Klik "Pipeline" bernavigasi ke /pipeline ("Biosimilar Pipeline", tabel program dengan stage bar: Ranibizumab, Natalizumab, Vedolizumab, Omalizumab, Ustekinumab, Aflibercept, Pembrolizumab, Tocilizumab); klik "Read more" Natalizumab bernavigasi ke /pipeline/natalizumab ("Natalizumab", stage pill Discovery / Development / Clinical / Filed / Commercialized semuanya terisi teal, "Therapeutic area — Multiple Sclerosis", "Reference product — Neurelle® (Biogen)", "Commercial partners — Orvane", "Status — Commercialized**") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 1) |
| 9 | Reveal / parallax section di bawah hero (selain zoom bubble) | scroll | Selain zoom bubble hero (baris 5), reveal tiap section di bawah hero tidak tercapai/diamati dalam waktu observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll sampai bawah homepage dan catat reveal/parallax tiap section |
| 10 | Tombol gaya accordion homepage "MARKET REACH", "DEVELOPMENT", "MANUFACTURING", "PARTNERSHIPS", "PIPELINE" | klik | Tombol-tombol ini berada di bawah hero pinned dan tidak tercapai dengan scroll dalam waktu yang dihabiskan; perilaku klik/expand-nya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: capai tombol-tombol ini, klik, dan catat perilakunya |
| 11 | Link "Explore the pipeline" | klik | Link tidak teramati/diklik dalam observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik link dan catat tujuannya |
| 12 | Hover tautan/nav lain (selain "Company") | hover | Hanya hover "Company" yang diuji; hover nav/tautan lain tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap item nav dan catat perubahannya |
| 13 | Foto vial (capture Design Gallery kedua) | load | Foto vial dengan tutup teal dari capture Design Gallery kedua tidak diverifikasi terpisah sebagai visual berbeda dalam scroll live di sesi ini; satu pengecekan screenshot melaporkan sebuah gambar hero masih pending loading | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat keberadaan dan posisi foto vial di halaman live |
- Loader/preloader: tidak ada yang dicatat — lihat §12 (tidak ada di situs ini sejauh observasi, atau tidak teramati; jangan ditambahkan).
- Filter/sort/pencarian, pagination, "load more", infinite scroll: tidak ada yang dicatat — jangan ditambahkan.
- State komponen (kosong/loading/error/hover/aktif/nonaktif): tidak diverifikasi sistematis — lihat §12.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: klik menu → halaman terkait; klik program pipeline / artikel Insights di homepage → halaman detail individual (tidak dibuka saat observasi); klik "Explore open roles" → halaman Careers/lowongan (tidak diverifikasi); klik "Contact" → halaman kontak (tidak diverifikasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak dicatat dalam research file. Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun yang dicatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan (footer menyebut "Cookie center" dan "Cookies policy" sebagai tautan, tapi tidak ada banner yang muncul yang tercatat).
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll yang dicatat; tidak ada filter/sort/search yang dicatat.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang dicatat di homepage; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang dicatat.

## 12. YANG BELUM PASTI
- Isi halaman detail pipeline individual (program pipeline yang ditaut dari homepage): hanya Natalizumab yang dibuka live 23 Nov 2026 (/pipeline/natalizumab — stage pill Discovery / Development / Clinical / Filed / Commercialized semuanya terisi teal, "Therapeutic area — Multiple Sclerosis", "Reference product — Neurelle® (Biogen)", "Commercial partners — Orvane", "Status — Commercialized**"); program lain tidak dibuka — isi, URL, dan struktur halamannya tidak terverifikasi. JANGAN dikarang.
- Konflik (observasi live 23 Nov 2026): gesture scroll pertama praktis tidak melakukan apa-apa yang terlihat (timed out) meski halaman bisa di-scroll — zoom hero yang terikat scroll membuat satu langkah scroll penuh menghasilkan hampir tidak ada konten baru; klaim lama "scrolling bergerak melalui section berurutan" dikoreksi menjadi scroll lambat/halus + zoom bubble hero (§8A baris 5).
- Konflik (observasi live 23 Nov 2026): angka "2" / "12+" adalah teks statis, bukan counter beranimasi (§8A baris 4).
- Konflik (observasi live 23 Nov 2026): tabel /pipeline menampilkan 8 program (Ranibizumab, Natalizumab, Vedolizumab, Omalizumab, Ustekinumab, Aflibercept, Pembrolizumab, Tocilizumab), sedangkan tabel homepage di spesifikasi ini hanya 5 program — perlu dicek apakah homepage live juga menampilkan 8 program atau tabel /pipeline memang lebih lengkap.
- Klik "Read more" Ranibizumab di /pipeline ditolak karena barisnya berada di bawah nav sticky; baris Natalizumab terklik bersih (observasi live 23 Nov 2026).
- Satu pengecekan screenshot 23 Nov 2026 melaporkan sebuah gambar hero masih pending loading — keberadaan/posisi foto vial tetap belum terverifikasi.
- Isi halaman detail anggota tim individual: tidak dibuka — tidak terverifikasi.
- Isi halaman artikel Insights individual: tidak dibuka — isi lengkap, author, dan gambar artikel tidak terverifikasi.
- Isi halaman Company (About us, What we do), Partnerships, Careers, dan Contact: tidak terverifikasi — hanya nama dan keberadaannya di nav yang tercatat.
- Isi halaman legal footer (Cookie center, Terms of use, Imprint, Privacy policy, Cookies policy, Code of conduct, Third-party code of conduct): tidak terverifikasi — hanya nama tautannya yang tercatat.
- Struktur section halaman /pipeline dan /insights di luar tabel pipeline dan daftar insights: tidak terverifikasi — replika membangun kedua halaman itu hanya dari fakta tercatat (tabel + daftar insights) dengan header/footer yang sama.
- Foto vial di capture Design Gallery kedua (vial dengan tutup teal): tidak diverifikasi terpisah sebagai visual berbeda dalam scroll live di sesi ini — keberadaan/posisinya di halaman live tidak pasti.
- Konflik nav: research file bagian layout menulis pill navigasi "About, Pipeline, Partnerships, Insights, Careers", sedangkan Fase 0 menulis "Company (dropdown — About us, What we do), Pipeline, Partnerships, Insights, Careers, Contact". Spesifikasi ini memakai bentuk Fase 0; perlu dicek ulang di situs asli.
- Konflik lokasi: stat menulis "Operating from — Altmoor, Helvaria" sedangkan footer menulis "Office — Lindhaven, Helvaria". Keduanya dicatat verbatim apa adanya; jangan disamakan tanpa verifikasi.
- Footnote "*** In development." tidak memiliki baris tabel bertanda "***" — dicatat apa adanya; jangan diperbaiki.
- Perilaku header saat scroll: pill nav terverifikasi tetap pinned (observasi live 23 Nov 2026); styling hover tautan selain "Company" dan state aktif menu: tidak terverifikasi.
- Loader/preloader: terverifikasi TIDAK ADA (observasi live 23 Nov 2026 — situs termuat seketika dengan hero sudah terlihat); replika tidak menambahkan loader.
- Animasi spesifik (reveal/parallax section di bawah hero) dan efek hover selain dropdown "Company": tidak terverifikasi detailnya.
- Lebar maksimum container, padding sisi, jarak antar-section, radius sudut pasti, dan ukuran font pasti: tidak terukur dari catatan — replika memakai nilai yang wajar dan mencatatnya sebagai pendekatan.
- Layout tablet/mobile: belum terverifikasi.
- Tautan sosial media di footer dan baris copyright: tidak dicatat dalam observasi — jangan ditambahkan.
- Konten dinamis: kartu Insights bertanggal (2026) dan tabel pipeline adalah yang paling dekat dengan data dinamis; di replika nilainya adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto berhak cipta: foto vial (bila ada) tidak bisa disalin mentah — replika memakai stand-in gradien teal dan mencatatnya sebagai perbedaan di laporan verifikasi.
