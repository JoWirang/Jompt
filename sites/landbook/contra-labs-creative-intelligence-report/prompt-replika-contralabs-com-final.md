# PROMPT FINAL — REPLIKA 1:1 Monograph Lab (monographlab.example)
# URL: https://monographlab.example
# JENIS SITUS: Blog / media — halaman laporan riset interaktif (SATU halaman laporan panjang di dalam situs induk multi-page)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL (palet disalin verbatim dari halaman detail Land-book). Spesifikasi lengkap:
# replika-contralabs-com-spesifikasi.md. Laporan perbedaan:
# replika-contralabs-com-laporan-beda.md. Replika hasil build:
# contralabs-com/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang halaman
laporan Monograph Lab
(https://monographlab.example) agar SAMA PERSIS 1:1
dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan
perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "2,000+" jangan jadi "150k+", "78%" jangan jadi
  "80%", "5.2 hours" jangan jadi "5 hours", "January and March 2026" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Tab chart aslinya tab — jangan dibuat accordion.
  Kontrol chart ("About this chart", "Download image", "Share on X/LinkedIn") tetap
  ada sebagai kontrol UI. Key findings tampil sekaligus — jangan dibuat accordion.
- JANGAN UBAH ARSITEKTUR HALAMAN. SATU halaman laporan tetap satu halaman; jangan
  tambah halaman situs induk (Offerings, Research, Jobs, Join network).
- JANGAN PINDAH ELEMEN. Teks methodology tetap di section Methodology, bukan di footer.
- JANGAN UBAH BERAT FONT. Serif display aslinya bukan extra-bold — jangan dibuat
  extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Video latar yang tidak bisa diputar di observasi
  dibangun sebagai placeholder teal — jangan mengarang frame video.
- JANGAN GANTI FOTO/VIDEO DENGAN SEMBARANGAN. Video latar berhak cipta — pakai bidang
  teal sebagai pengganti dan catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
- KONFLIK ANGKA: research mencatat "2,000+" sementara Fase 0 mencatat "150k+
  creative professionals; 2M+ network". Tulis KEDUA versi apa adanya, jangan pilih
  diam-diam dan jangan gabung jadi satu daftar karangan.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Monograph Lab — https://monographlab.example — Blog/media, halaman laporan riset interaktif, satu halaman laporan panjang warna teal di dalam situs induk multi-page. Land-book: 3 saves, Verified Nov 20; Category Other; styles Animation, Background Video, Parallax; industries AI, Design; typography Serif; type Resource; platform Framer; Pages 1.

## 2. PETA SITUS
SATU halaman laporan panjang di dalam situs induk multi-page. Yang ditiru: halaman laporan ini sendiri. Section laporan berupa anchor dalam halaman: Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion. Nav level situs: Offerings, Research, Jobs, Join network, Get the report. Footer: Creative human data, Benchmark, Research, Datasets, Jobs. TIDAK ADA login/paywall. Konten gated email: dua form email "Get the full Creative Monograph Lab 2026 Report" (tidak disubmit). Konten berbasis data dan interaktif: 13 chart (menurut Fase 0), 11 video di DOM (semua "Unable to play media"). Data survei tetap, bukan live. Bahasa Inggris saja. Tanpa toggle gelap/terang.

## 3. PALET WARNA (verbatim dari Land-book; perkiraan visual)
#39615A, #0C3B31, #A8997A, #837A57, #D0BFA1, #5F5836, #51786E, #4B5B3B, #615424, #050702. Hero: bidang teal gelap (#39615A / #0C3B31) dengan teks putih.

## 4. TIPOGRAFI
Land-book: Serif. Live: large serif display untuk "Creative Monograph Lab Report" dan section headings, small sans/mono labels untuk stats dan chart annotations, plain sans body copy. Tidak ada nama font yang diterbitkan — jangan karang nama font.

## 5. LAYOUT UMUM
Satu halaman laporan panjang, satu kolom konten: hero video latar → Key findings → Stats band → Charts → Methodology → What this means for you → Download the full report → Footer. Header satu baris.

## 6. URUTAN SECTION (atas ke bawah)
Header → Hero → "Key findings" → Stats band → Charts → "Methodology" → "What this means for you" → "Download the full report" → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "Monograph Lab Labs". Menu: "Report" / "Methodology" / "Findings". Kanan: tombol "Download".

### Hero (background video, dark teal/green — di observasi video tidak pernah melukis; replika memakai bidang teal)
Judul: "Creative Monograph Lab Report 2026". Sub-judul: "The state of creative work in the age of AI." Copy: "We surveyed 2,000+ creative professionals to understand how AI is changing the way we work." Form email (tidak disubmit): field "Enter your email" + tombol "Download the report".

### "Key findings" — 5 numbered findings, verbatim
1. "AI is now a daily tool." / 2. "Creativity is still human." / 3. "Speed is up, quality is contested." / 4. "New roles are emerging." / 5. "The best teams blend AI and craft."

### Stats band — 4 statistik, verbatim
"2,000+ creative professionals surveyed" / "78% use AI daily" / "64% say AI improves their work" / "52% worry about originality".

### Charts — bar/line charts
"AI adoption by role" — Designers 78%, Writers 64%, Developers 52%, Marketers 71%. "Time saved per week" — 5.2 hours average. "Top AI tools" — ChatGPT, Midjourney, Figma AI, Runway, Claude (nilai per alat TIDAK tercatat — jangan dikarang). Kontrol per chart (menurut Fase 0): "About this chart", "Download image", "Share on X/LinkedIn", dan tab-tab: Paid vs Portfolio Projects; disiplin Brand/Graphic/Video/Motion/Product/Web Design/Web Development/Marketing; LLM / Image / Video / Audio / Coding / Native-creative-tools; Earnings. Isi tiap chart dari 13 chart Fase 0 dan nilai tiap tab TIDAK tercatat — tab yang isinya tidak tercatat jangan diisi karangan.

### "Methodology"
Teks verbatim: "We surveyed 2,000+ creative professionals across 40 countries between January and March 2026."

### "What this means for you" — rekomendasi, verbatim
"Use AI for speed, humans for taste." / "Build new skills." / "Protect originality."

### "Download the full report" — form email kedua (tidak disubmit)
Judul: "Download the full report". Label form menurut Fase 0: "Get the full Creative Monograph Lab 2026 Report". Field/tombol memakai yang sama dengan form pertama ("Enter your email" + "Download the report") karena tidak dirinci terpisah.

### Footer
Wordmark "Monograph Lab Labs". Kolom: Report, Company, Resources, Legal. Social icons. Copyright verbatim: "© 2026 Monograph Lab Labs".

## 8. KOMPONEN & INTERAKSI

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

## 9. ALUR
Download laporan: (1) masukkan email ke "Enter your email" di hero atau di "Download the full report"; (2) klik "Download the report". Langkah setelah klik TIDAK teramati (form tidak disubmit) — jangan dikarang, jangan kirim form sungguhan. Tidak ada keranjang/checkout/pencarian. Tidak ada login.

## 10. RESPONSIF
Diamati hanya di DESKTOP (browser cloud, Environment 2). Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Semua screenshot live berupa bidang teal solid, jadi verifikasi visual tidak dimungkinkan dari screenshot.

## 11. YANG TIDAK ADA
Tidak ada harga (laporan gratis via form email); tidak ada pricing page. Tidak ada login/paywall. Tidak ada tombol CTA selain "Download" dan "Download the report". Tidak ada popup, modal, banner cookie. Tidak ada newsletter terpisah, keranjang, checkout, akun, komentar, widget chat, tombol "back to top". Tidak ada pengalih bahasa, toggle gelap/terang, peta, 3D, embed sosial. Tidak ada pagination/load more/infinite scroll.

## 12. YANG BELUM PASTI
- KONFLIK ANGKA SURVEI: research "2,000+" vs Fase 0 "150k+ creative professionals; 2M+ network" — keduanya ditulis apa adanya; perlu dicek ulang di situs asli.
- KONFLIK CHART: research 3 chart bernama vs Fase 0 13 chart dengan tab-tabnya; isi tiap chart Fase 0, isi tiap section laporan, isi metodologi lengkap, dan nilai tab Earnings TIDAK tercatat — jangan dikarang.
- Nilai per alat pada "Top AI tools" tidak tercatat — hanya nama alatnya.
- Semua screenshot live berupa bidang teal solid dan 11 video "Unable to play media" — konten direkam dari teks halaman, bukan screenshot visual; posisi/ukuran/warna per elemen tidak terverifikasi visual.
- REVISI 23 Nov 2026 (§8A, observasi live 23 Nov): klaim §8 lama "TIDAK ADA gerakan yang bisa diamati" (sesi 22 Nov, screenshot teal solid) kini TERBATAS — observasi live 23 Nov membuktikan gerakan memang ada: sekuens intro hero berwaktu, hero pinned/scroll-linked dengan globe foto portrait, dan tab chart "Portfolio Projects" yang berfungsi. 11 video tetap "Unable to play media." di browser observasi.
- KONFLIK DATA CHART (23 Nov): banyak nilai chart di data halaman berbunyi "0.0%"/"$0" padahal chart visual menunjukkan garis, bubble, dan hitungan ("ChatGPT 13,165", "Claude 10,286", "Photoshop 69%, ChatGPT 68%") — kemungkinan animasi count-up/bar-fill belum berjalan untuk chart off-screen saat observasi; BUKAN bukti chart-nya salah; perlu observasi ulang dengan scroll tiap chart ke viewport.
- Nama font-family tidak diterbitkan — jangan dikarang. Tujuan anchor persis, perilaku header saat scroll, perilaku hover: tidak tercatat. Field/tombol form kedua tidak dirinci terpisah. Layout tablet/mobile belum terverifikasi. Halaman lain situs induk di luar cakupan (SATU halaman laporan).

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- SATU halaman laporan: contralabs-com/index.html, self-contained (inline CSS+JS).
- Header Monograph Lab Labs + hero video teal (pengganti: bidang teal dengan judul) + form email "Enter your email" + tombol "Download the report" — form JANGAN di-submit, hanya tampil — + 5 key findings bernomor + stats band + chart bar/line (dari angka yang tercatat di research; chart Fase 0 yang angkanya tidak tercatat JANGAN dibuat-buat — tandai) + Methodology + rekomendasi + form download kedua + footer.
- Kontrol chart ("About this chart", "Download image", "Share on X/LinkedIn", tab-tab) tampilkan sesuai catatan Fase 0 sebagai kontrol UI; tab yang isinya tidak tercatat jangan diisi karangan.
- Video yang tidak bisa diputar di observasi: bangun sebagai placeholder teal dan catat sebagai perbedaan.
- Tidak ada login/paywall (konten gated email — form saja, tanpa isi laporan lengkap di baliknya).

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-contralabs-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-contralabs-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-contralabs-com-final.md` — file ini.
4. Replika hasil build: `contralabs-com/index.html`.
