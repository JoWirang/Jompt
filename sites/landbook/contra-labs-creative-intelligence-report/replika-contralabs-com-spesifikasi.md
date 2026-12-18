# SPESIFIKASI REPLIKA — Monograph Lab
# URL: https://monographlab.example
# JENIS SITUS: Blog / media — halaman laporan riset interaktif (SATU halaman laporan panjang di dalam situs induk multi-page)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL (palet di bawah disalin verbatim dari halaman detail Land-book), bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/landbook-research-2-2026-11-22.md bagian "## 10. Monograph Lab" (observasi live 22 Nov 2026) dan ~/workspace/replika-website/landbook-fase-0-batch2-2026-11-22.md bagian "## 10. Creative Monograph Lab Report" (Fase 0).
# PENTING: kedua sumber di atas TIDAK SEPAKAT soal angka survei dan chart (lihat section 12). Spesifikasi ini menulis KEDUA versi apa adanya, tidak memilih diam-diam dan tidak menggabungkannya menjadi satu daftar karangan.

---

## 1. IDENTITAS
- Nama situs: Monograph Lab
- URL: https://monographlab.example
- JENIS SITUS: Blog / media — halaman laporan riset interaktif. SATU halaman laporan panjang (warna teal), di dalam situs induk multi-page (Monograph Lab Labs). Bukan landing page produk, bukan toko, bukan portofolio, bukan SaaS/dashboard.
- Judul halaman (sebagaimana tercatat): "Creative Monograph Lab Report 2026"
- Tanggal observasi: 22 Nov 2026
- Land-book detail URL: https://monographlab.example
- Land-book: 3 saves, Verified Nov 20; Category Other; styles Animation, Background Video, Parallax; industries AI, Design; typography Serif; type Resource; platform Framer; Pages 1. Halaman detail Land-book ini hanya menampilkan tab Preview dan Pages (1) — tidak ada tab Sections atau Headlines. Sebuah motion-preview video juga ditampilkan di halaman detail Land-book.

## 2. PETA SITUS
- Arsitektur: SATU halaman laporan panjang, di dalam situs induk multi-page (Monograph Lab Labs). Yang ditiru dulu (dan satu-satunya halaman yang dibangun dalam replika ini): halaman laporan ini sendiri — https://monographlab.example
- Section laporan sendiri berupa anchor dalam halaman (tautan footer): Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion. Urutan replikasi mengikuti 7 urutan section ini.
- Nav level situs (sebagaimana tercatat di Fase 0): Offerings, Research, Jobs, Join network, Get the report.
- Footer (sebagaimana tercatat di Fase 0): Creative human data, Benchmark, Research, Datasets, Jobs.
- Header di halaman laporan (sebagaimana tercatat di research): "Monograph Lab Labs" wordmark, "Report", "Methodology", "Findings", "Download" button.
- Halaman mana yang di balik login / paywall / langganan: TIDAK ADA login/paywall. Konten GATED email: laporan lengkap di-gate email — dua form email "Get the full Creative Monograph Lab 2026 Report" di halaman (tidak disubmit saat observasi). Laporan gratis via form email; tidak ada harga.
- Hierarki: situs induk Monograph Lab Labs → halaman laporan ini (halaman primer untuk replika ini). Halaman-halaman lain situs induk (Offerings, Research, Jobs, Join network, dan halaman-halaman footer) TIDAK dibangun dalam replika ini — arsitektur halaman SATU halaman laporan jangan diubah menjadi situs multi-page.
- Sifat konten: berbasis data dan interaktif, bukan murni statis: 13 chart (menurut Fase 0), masing-masing dengan kontrol "About this chart", "Download image", "Share on X/LinkedIn" dan tab (lihat section 7 dan 8). Data survei tetap, bukan live (menurut Fase 0: data survei "150k+ creative professionals; 2M+ network" tetap, bukan live). 11 video ada di DOM tapi semua "Unable to play media" di browser observasi. Tanpa audio/peta/3D. Bahasa Inggris saja. Halaman warna teal (area hero tampil layar teal solid saat capture, DOM lengkap); tanpa toggle gelap/terang.

## 3. PALET WARNA (disalin verbatim dari halaman detail Land-book; hex adalah PERKIRAAN VISUAL)
- Palet yang diterbitkan Land-book (verbatim): #39615A, #0C3B31, #A8997A, #837A57, #D0BFA1, #5F5836, #51786E, #4B5B3B, #615424, #050702.
- Pemakaian yang teramati/dicatat:
  - Latar hero / bidang teal solid: teal gelap/hijau gelap (dari palet: #39615A dan #0C3B31; area hero tampil layar teal solid saat capture).
  - Teks utama di atas teal: putih (teramati dari teks halaman di atas bidang teal).
  - Aksen tanah/khaki: #A8997A, #837A57, #D0BFA1, #5F5836, #615424 (dari palet Land-book; pemakaian per elemen tidak dirinci di catatan observasi — jangan dikarang).
  - Teal menengah: #51786E; hijau zaitun gelap: #4B5B3B; hampir hitam: #050702.
- Catatan kejujuran: karena semua screenshot live berupa bidang teal solid (video latar tidak pernah melukis), pemakaian warna per elemen di luar hero tidak bisa diverifikasi secara visual — palet di atas adalah palet Land-book apa adanya, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Land-book mengatakan: Serif.
- Live (sebagaimana tercatat di research): large serif display untuk "Creative Monograph Lab Report" dan section headings, small sans/mono labels untuk stats dan chart annotations, plain sans body copy.
- Berat font: TIDAK tercatat secara spesifik di catatan observasi — jangan menebak berat font; pakai serif display dengan berat yang teramati secara umum (bukan extra-bold) dan sans regular untuk body. Jangan karang nama font — tidak ada nama font-family yang diterbitkan Land-book maupun yang terlihat di observasi.
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat di catatan observasi — tulis "tidak tercatat", jangan dikarang.

## 5. LAYOUT UMUM
- Satu halaman laporan panjang, satu kolom konten laporan (hero video latar di atas, lalu findings, stats, chart, methodology, rekomendasi, form download kedua, footer).
- Lebar maksimum container, padding sisi, jarak antar-section, garis pemisah, radius sudut: TIDAK tercatat dalam angka di catatan observasi — jangan dikarang; bangun dengan layout laporan satu kolom yang wajar mengikuti urutan section.
- Header: satu baris (wordmark kiri, nav tengah, tombol "Download" kanan) — sebagaimana tercatat di research.
- Tidak ada sidebar.

## 6. URUTAN SECTION PER HALAMAN
Halaman laporan (atas ke bawah), menggabungkan kedua sumber apa adanya:
1. Header — "Monograph Lab Labs" wordmark, "Report", "Methodology", "Findings", "Download" button
2. Hero (background video, dark teal/green) — "Creative Monograph Lab Report 2026" + sub-judul + copy survei + form email pertama
3. "Key findings" — 5 numbered findings
4. Stats band — 4 statistik
5. Charts — chart bar/line (angka yang tercatat di research: "AI adoption by role", "Time saved per week", "Top AI tools"; 13 chart menurut Fase 0 — lihat section 7 dan 12)
6. "Methodology"
7. "What this means for you" — rekomendasi
8. "Download the full report" — form email kedua
9. Footer — "Monograph Lab Labs" dengan kolom Report, Company, Resources, Legal; social icons; "© 2026 Monograph Lab Labs"
- Urutan 7 section laporan menurut Fase 0 (anchor dalam halaman): Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion. Catatan observasi research tidak memetakan tiap section laporan ini ke blok teks di atas satu per satu — pemetaan itu TIDAK tercatat; jangan dikarang. Urutan di atas adalah urutan blok sebagaimana tercatat di research; 7 nama section Fase 0 dicatat di sini apa adanya.

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark "Monograph Lab Labs".
- Menu, berurutan (sebagaimana tercatat di research): "Report" / "Methodology" / "Findings".
- Kanan: tombol "Download".
- Nav level situs menurut Fase 0 (dicatat apa adanya; tidak diverifikasi apakah ini nav yang sama dengan header halaman laporan): Offerings, Research, Jobs, Join network, Get the report.
- Tidak tercatat: apakah header fixed, apakah berubah saat scroll, apakah ada dropdown, ikon pencarian, atau pengalih bahasa — tulis "tidak tercatat", jangan dikarang.

### 7.2 Hero (background video, dark teal/green)
- Latar: background video, dark teal/green. Di browser observasi video TIDAK PERNAH melukis — setiap screenshot berupa bidang teal solid dan semua 11 video di halaman melaporkan "Unable to play media". Karena itu hero dalam replika dibangun sebagai bidang teal (placeholder) dengan judul di atasnya, dan ini dicatat sebagai perbedaan di laporan verifikasi.
- Teks, verbatim, berurutan:
  - Judul: "Creative Monograph Lab Report 2026"
  - Sub-judul: "The state of creative work in the age of AI."
  - Copy: "We surveyed 2,000+ creative professionals to understand how AI is changing the way we work."
  - Form email (tidak disubmit): field email dengan placeholder "Enter your email" dan tombol "Download the report".
- Tombol lain di hero: TIDAK tercatat — jangan tambah.
- KONFLIK ANGKA (lihat section 12): Fase 0 mencatat data survei "150k+ creative professionals; 2M+ network". Copy hero di atas ("2,000+") adalah versi research. KEDUA versi ditulis di sini apa adanya.

### 7.3 "Key findings"
- Judul section: "Key findings"
- 5 numbered findings, verbatim:
  1. "AI is now a daily tool."
  2. "Creativity is still human."
  3. "Speed is up, quality is contested."
  4. "New roles are emerging."
  5. "The best teams blend AI and craft."
- Penomoran: 1–5 (sebagaimana tercatat). Teks isi tambahan di bawah tiap finding: TIDAK tercatat di research — jangan dikarang.

### 7.4 Stats band
- 4 statistik, verbatim (angka sebagaimana ditangkap dalam teks halaman):
  - "2,000+ creative professionals surveyed"
  - "78% use AI daily"
  - "64% say AI improves their work"
  - "52% worry about originality"
- KONFLIK ANGKA (lihat section 12): Fase 0 mencatat "150k+ creative professionals; 2M+ network" — angka yang berbeda dari "2,000+" di atas. KEDUA versi ditulis apa adanya.

### 7.5 Charts
- Jenis: bar/line charts (sebagaimana tercatat di research).
- Chart yang angkanya TERCATAT di research (verbatim, boleh dibangun):
  - "AI adoption by role" — Designers 78%, Writers 64%, Developers 52%, Marketers 71%
  - "Time saved per week" — 5.2 hours average
  - "Top AI tools" — ChatGPT, Midjourney, Figma AI, Runway, Claude (daftar nama alat; angka/persentase per alat TIDAK tercatat — jangan dikarang)
- Chart menurut Fase 0 (dicatat apa adanya; isi/angkanya TIDAK tercatat — JANGAN dibuat-buat, JANGAN dibangun dengan angka karangan):
  - Total 13 chart di halaman.
  - Masing-masing chart memiliki kontrol "About this chart", "Download image", "Share on X/LinkedIn" dan tab.
  - Tab-tab yang tercatat (nama tab saja, tanpa isi): Paid vs Portfolio Projects; tab disiplin Brand/Graphic/Video/Motion/Product/Web Design/Web Development/Marketing; tab LLM / Image / Video / Audio / Coding / Native-creative-tools; tab Earnings.
  - Isi tiap chart dari 13 chart Fase 0, nilai tiap tab, dan isi tab Earnings: TIDAK tercatat. Dalam replika, kontrol chart dan nama tab ditampilkan sebagai kontrol UI sesuai catatan Fase 0, tetapi tab yang isinya tidak tercatat TIDAK diisi karangan — ditandai sebagai belum tercatat.
- Catatan visual: chart-chart di atas direkam dari teks halaman, BUKAN dari screenshot visual — semua screenshot live berupa bidang teal solid.

### 7.6 "Methodology"
- Judul section: "Methodology"
- Teks, verbatim: "We surveyed 2,000+ creative professionals across 40 countries between January and March 2026."
- Isi metodologi lengkap (di luar kalimat di atas): TIDAK tercatat — jangan dikarang.
- KONFLIK ANGKA: kalimat di atas menyebut "2,000+"; Fase 0 mencatat "150k+ creative professionals; 2M+ network". KEDUA versi ditulis apa adanya (lihat section 12).

### 7.7 "What this means for you"
- Judul section: "What this means for you"
- Rekomendasi, verbatim:
  - "Use AI for speed, humans for taste."
  - "Build new skills."
  - "Protect originality."
- Teks isi tambahan di bawah tiap rekomendasi: TIDAK tercatat — jangan dikarang.

### 7.8 "Download the full report" (form email kedua)
- Judul: "Download the full report"
- Form email kedua (tidak disubmit saat observasi). Label form menurut Fase 0: "Get the full Creative Monograph Lab 2026 Report".
- Field dan tombol form kedua: TIDAK dirinci terpisah di research — replika memakai field dan tombol yang sama dengan form pertama ("Enter your email" + "Download the report") dan menandai asumsi ini di laporan verifikasi; JANGAN mengarang label tombol yang berbeda. Form JANGAN di-submit — hanya tampil.
- Tidak ada harga: laporan gratis via form email; tidak ada pricing page dan tidak ada harga.

### 7.9 Footer
- Wordmark: "Monograph Lab Labs".
- Kolom (sebagaimana tercatat di research): Report, Company, Resources, Legal.
- Social icons (jenis/jejaring TIDAK dirinci — jangan dikarang nama jejaringnya).
- Baris copyright, verbatim: "© 2026 Monograph Lab Labs"
- Kolom footer menurut Fase 0 (dicatat apa adanya): Creative human data, Benchmark, Research, Datasets, Jobs.
- Tautan footer berupa anchor section laporan (menurut Fase 0): Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion.
- Alamat/email/telepon di footer: TIDAK tercatat — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Background video hero + parallax adalah styles yang dinyatakan Land-book (Animation, Background Video, Parallax). Di browser observasi video tidak bisa diputar ("Unable to play media" pada 11 video), sehingga TIDAK ADA gerakan yang bisa diamati — jangan mengarang animasi video. Replika memakai placeholder teal statis.
- Form email-gated download (DUA kali di halaman): field "Enter your email" + tombol "Download the report". Form TIDAK disubmit saat observasi; alur setelah submit TIDAK teramati — jangan dikarang (tidak ada pesan sukses/error yang tercatat).
- Key findings: daftar bernomor 1–5, tampil sekaligus (bukan accordion — tidak ada perilaku buka/tutup yang tercatat).
- Stats band: 4 statistik tampil sekaligus; apakah angka menghitung naik (count-up) saat scroll TIDAK tercatat — jangan dikarang; replika menampilkan angka statis.
- Charts: bar/line charts. Kontrol per chart (menurut Fase 0): "About this chart", "Download image", "Share on X/LinkedIn", dan tab-tab (Paid vs Portfolio Projects; disiplin Brand/Graphic/Video/Motion/Product/Web Design/Web Development/Marketing; LLM / Image / Video / Audio / Coding / Native-creative-tools; Earnings). Tab chart TETAP tab (model interaksi tidak diubah): mengklik tab mengganti tampilan chart — tetapi karena isi tiap tab TIDAK tercatat, replika menampilkan nama tab sebagai kontrol UI dan menandai isi tab yang belum tercatat, tanpa mengarang angka.
- Navigasi anchor: menu header ("Report", "Methodology", "Findings") dan anchor footer (Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion) mengarah ke section dalam halaman — tujuan anchor persis per tautan TIDAK tercatat satu per satu; jangan dikarang.
- State komponen: loading state video ("Unable to play media") teramati; empty/no-data, error form, hover, aktif/terpilih: TIDAK tercatat secara sistematis — jangan dikarang.
- Filter/sort/pencarian, pagination, "load more", infinite scroll: TIDAK tercatat ada di halaman ini — jangan ditambah.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Background video hero | auto | Hero berlatar video (dark teal/green); di observasi live 23 Nov 2026 semua 11 video di halaman berbunyi "Unable to play media." [disabled] — TIDAK ADA video yang main di mana pun di halaman (catat sebagai video tidak bisa diputar, BUKAN "tidak ada video"); apakah video bisa diputar di browser yang mendukung tetap belum diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video latar di browser yang mendukung dan catat gerakan/isinya |
| 2 | Tab chart "Portfolio Projects" | klik | Observasi live 23 Nov 2026: klik tab "Portfolio Projects" berhasil — tab menjadi [selected] (putih, vs. teal "Paid Projects"), heading berubah menjadi "Portfolio projects with AI tools", tampil chart garis biru naik dari sekitar 9,5% ke sekitar 16% dari "Apr 25" ke "Jul 26", dengan kontrol "Download image", "Share on X" dan "Share on LinkedIn" | tidak tercatat | Terverifikasi |
| 3 | Kontrol chart "About this chart" / "Download image" / "Share on X/LinkedIn" | klik | Kontrol ada per chart (13 chart, menurut Fase 0); tombol "Download image" / "Share on X" / "Share on LinkedIn" dan popup "About this chart" TIDAK diklik/dibuka saat observasi 23 Nov 2026, jadi perilaku klik tiap kontrol tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap kontrol ("Download image", "Share on X", "Share on LinkedIn", "About this chart") dan catat perilakunya |
| 4 | Form email-gated download (2×) | klik | Field "Enter your email" + tombol "Download the report" (dua kali di halaman); form "Get the report" TIDAK disubmit saat observasi; alur setelah submit tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: alur setelah submit form (pesan sukses/error, redirect, unduhan) — tanpa mengirim form sungguhan |
| 5 | Navigasi anchor (header + footer) | klik | Menu header ("Report", "Methodology", "Findings") dan anchor footer (Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion) mengarah ke section dalam halaman; tujuan anchor persis per tautan tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 6 | Count-up stats band | scroll | 4 statistik tampil sekaligus (2,000+ surveyed, 78%, 64%, 52%); apakah angka menghitung naik saat scroll tidak tercatat; tidak ada counting yang teramati dalam dua screenshot berjarak 5 detik pada 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah angka stats menghitung naik saat tampil |
| 7 | Parallax (gaya Land-book) | scroll | Background Video dan Parallax adalah styles yang dinyatakan Land-book; tidak ada gerakan parallax yang bisa diamati di browser observasi (semua screenshot bidang teal solid pada 22 Nov; hero pinned teramati 23 Nov, lihat baris 13) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku parallax tiap section di browser yang bisa memutar video |
| 8 | Animasi chart (bar/line) / count-up chart | scroll | Banyak nilai chart di data halaman berbunyi "0.0%" atau "$0" (mis. "Barriers to AI adoption" semua "0.0%", "Brand guidelines" "$0", "Full brand identity" "$0", "Logo / logo suite" "$0", persentase tools "0.0%") padahal chart visual menunjukkan garis, bubble, dan hitungan (mis. "ChatGPT 13,165", "Claude 10,286", "Adobe Photoshop leads (69%), with ChatGPT close behind (68%)"); animasi count-up / bar-fill BELUM berjalan untuk chart off-screen itu saat observasi — ini BUKAN bukti chart-nya salah | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll tiap chart off-screen ke dalam viewport dan amati apakah nilai menghitung naik / bar terisi |
| 9 | Hover "More about Monograph Lab Labs" | hover | Observasi live 23 Nov 2026: hover "More about Monograph Lab Labs" tidak menunjukkan perubahan terlihat yang berbeda di frame yang terekam | tidak tercatat | Terverifikasi |
| 10 | Hover state komponen lain | hover | Hover, empty/no-data, error form, aktif/terpilih komponen lain tidak tercatat secara sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover dan state tiap kontrol chart dan form |
| 11 | Load: hero muncul dari layar teal kosong | auto (load) | Observasi live 23 Nov 2026: screenshot pertama adalah layar kosong teal solid tanpa teks, logo, atau counter; setelah 5 detik judul hero muncul ("Creative Monograph Lab 2026", "The largest creative industry report on AI adoption", "We surveyed 150k+ working creative professionals, combined with Monograph Lab's marketplace data, to explore how AI is reshaping the creative industry."); waktu sampai bisa dipakai tidak tercatat | tidak tercatat | Terverifikasi |
| 12 | Sekuens intro hero berwaktu | waktu (auto) | Observasi live 23 Nov 2026: hero berubah seiring waktu TANPA scroll — judul besar "Creative Monograph Lab 2026" memudar dan subtitle "The largest creative industry report on AI adoption" menjadi teks hero yang terlihat; ini sekuens intro berwaktu, bukan gerakan kontinu; tidak ada video autoplay, marquee, drift, atau counting dalam dua screenshot berjarak 5 detik | tidak tercatat | Terverifikasi |
| 13 | Hero pinned / scroll-linked + globe foto portrait + nav muncul | scroll | Observasi live 23 Nov 2026: hero terikat scroll / pinned; satu scroll ke bawah menampilkan globe besar bergaya berputar dari foto portrait di atas awan, dengan navigasi dot di sisi kiri; halaman lalu scroll normal melalui section laporan ("AI adoption", "Tools & models", "Workflow", "Earnings", "What's next", "Conclusions"); nav atas ("Offerings", "Research", "Jobs", "Join network", "Get the report") tidak terlihat di screenshot hero tapi terlihat setelah scroll | tidak tercatat | Terverifikasi |
| 14 | Tab chart disiplin / tools lain | klik | Tab-tab disiplin (Brand/Graphic/Video/Motion/Product/Web Design/Web Development/Marketing), tools (LLM / Image / Video / Audio / Coding / Native-creative-tools), dan Earnings TIDAK diklik saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap tab disiplin/tools/Earnings dan catat isi chart yang tampil |
| 15 | Video "Perspectives from creative leaders" | auto/klik | Video-video ini TIDAK teramati saat observasi 23 Nov 2026; semua 11 video di halaman berbunyi "Unable to play media." di browser observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video "Perspectives from creative leaders" di browser yang mendukung dan catat perilakunya |

## 9. ALUR (jika ada)
- Alur download laporan (satu-satunya alur): (1) pengguna memasukkan email ke field "Enter your email" di hero atau di section "Download the full report"; (2) pengguna mengklik tombol "Download the report". Langkah setelah klik (apakah file terunduh, apakah ada pesan konfirmasi, apakah ada redirect) TIDAK teramati karena form tidak disubmit saat observasi — jangan dikarang dan jangan pernah mengirim form sungguhan.
- Tidak ada alur keranjang/checkout/pencarian. Tidak ada login.
- Navigasi anchor: klik menu → scroll ke section dalam halaman (tujuan persis tidak tercatat satu per satu).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser cloud, Environment 2) pada 22 Nov 2026. Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi, dan tidak dilakukan pergantian ukuran perangkat. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)
- Tambahan: semua screenshot live berupa bidang teal solid — verifikasi visual layout (termasuk responsif) tidak dimungkinkan dari screenshot; konten direkam dari teks halaman.

## 11. YANG TIDAK ADA
- Tidak ada harga (laporan gratis via form email); tidak ada pricing page.
- Tidak ada login/paywall (konten gated email saja — form, tanpa isi laporan lengkap di baliknya yang teramati).
- Tidak ada tombol CTA selain tombol "Download" di header dan tombol "Download the report" pada kedua form email.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada newsletter terpisah (form email di halaman adalah form download laporan, bukan signup newsletter terpisah).
- Tidak ada keranjang, checkout, akun, komentar, widget chat, atau tombol "back to top" yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada peta, 3D, atau embed sosial yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Checklist yang tidak ada: empty/no-data state, error state form, filter/sort/search — semuanya tidak tercatat ada di halaman ini.

## 12. YANG BELUM PASTI
- KONFLIK ANGKA SURVEI — dua sumber observasi yang sama-sama tertanggal 22 Nov 2026 TIDAK SEPAKAT, dan spesifikasi ini TIDAK memilih salah satu:
  - Versi research (teks halaman): "We surveyed 2,000+ creative professionals…", stats "2,000+ creative professionals surveyed", methodology "We surveyed 2,000+ creative professionals across 40 countries between January and March 2026."
  - Versi Fase 0: data survei "150k+ creative professionals; 2M+ network".
  - Keduanya ditulis apa adanya di section 7. Perlu dicek ulang di situs asli mana yang benar (kemungkinan: "2,000+" adalah responden survei mendalam sementara "150k+" adalah ukuran network/komunitas, atau salah satu sumber salah baca — JANGAN ditebak; verifikasi di situs asli).
- KONFLIK CHART — research mencatat 3 chart bernama dengan angka ("AI adoption by role", "Time saved per week", "Top AI tools"); Fase 0 mencatat 13 chart dengan kontrol dan tab-tab (Paid vs Portfolio Projects; disiplin Brand/Graphic/Video/Motion/Product/Web Design/Web Development/Marketing; LLM/Image/Video/Audio/Coding/Native-creative-tools; Earnings). Isi tiap chart dari 13 chart Fase 0, isi tiap section laporan (Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion), isi metodologi lengkap, dan nilai tab Earnings: TIDAK TERCATAT — JANGAN dikarang. Perlu observasi ulang: buka tiap chart, catat tiap nilai dan tiap tab.
- Isi tiap section laporan (Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion): TIDAK tercatat di luar blok-blok di section 7 — perlu observasi ulang.
- Nilai per alat pada chart "Top AI tools" (ChatGPT, Midjourney, Figma AI, Runway, Claude): TIDAK tercatat — hanya nama alatnya yang tercatat.
- Semua screenshot live berupa bidang teal solid dan 11 video "Unable to play media" — konten di atas direkam dari teks halaman, bukan screenshot visual. Akibatnya: posisi persis tiap elemen, warna per elemen, ukuran font, dan tampilan visual chart TIDAK TERVERIFIKASI secara visual.
- REVISI 23 Nov 2026 (§8A, observasi live 23 Nov): klaim §8 lama "TIDAK ADA gerakan yang bisa diamati" (sesi 22 Nov, semua screenshot bidang teal solid) kini TERBATAS — observasi live 23 Nov membuktikan gerakan memang ada: sekuens intro hero berwaktu (judul besar memudar, subtitle menjadi teks hero), hero pinned/scroll-linked dengan globe foto portrait, dan tab chart "Portfolio Projects" yang berfungsi. Ini BUKAN berarti video bisa diputar — 11 video tetap "Unable to play media." di browser observasi.
- KONFLIK DATA CHART (23 Nov): banyak nilai chart di data halaman berbunyi "0.0%" atau "$0" (mis. "Barriers to AI adoption" semua "0.0%", "Brand guidelines" "$0") padahal chart visual menunjukkan garis, bubble, dan hitungan ("ChatGPT 13,165", "Claude 10,286", "Adobe Photoshop leads (69%), with ChatGPT close behind (68%)"). Penjelasan paling mungkin: animasi count-up / bar-fill BELUM berjalan untuk chart off-screen itu saat observasi — ini BUKAN bukti chart-nya salah; perlu observasi ulang dengan scroll tiap chart ke viewport.
- Nama font-family: tidak diterbitkan Land-book dan tidak terlihat di observasi — jangan dikarang.
- Tujuan anchor persis tiap tautan menu/footer, perilaku header saat scroll, dan perilaku hover: TIDAK tercatat.
- Field/tombol form download kedua: tidak dirinci terpisah — replika memakai yang sama dengan form pertama (lihat §7.8).
- Layout tablet/mobile: belum terverifikasi.
- Halaman-halaman lain situs induk Monograph Lab Labs (Offerings, Research, Jobs, Join network, dan halaman footer): TIDAK dibangun dalam replika ini (di luar cakupan: SATU halaman laporan).
- Foto/gambar berhak cipta: video latar dan gambar apa pun tidak bisa disalin mentah — replika memakai bidang teal sebagai pengganti dan mencatatnya sebagai perbedaan di laporan verifikasi.
