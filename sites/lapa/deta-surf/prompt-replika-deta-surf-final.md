# PROMPT FINAL — REPLIKA 1:1 Metrik Works (metrikworks.example)
# URL: https://metrikworks.example
# JENIS SITUS: SaaS / dashboard landing page (notebook / browser AI, "Metrik Works")
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + halaman galeri
# Lapa Ninja) | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL dari tema navy gelap (Fase 0), bukan
# nilai dari stylesheet. TIDAK ADA hex atau nama font yang dipublikasikan di sumber
# mana pun (ditegaskan catatan Tole).
# KONFLIK SUMBER: Tole vs Fase 0 berbeda pada tema (terang vs navy gelap) dan pada
# ada/tidaknya quote/testimonial di homepage. Build mengikuti FASE 0 (observasi
# browser live, paling baru) untuk kedua konflik itu — lihat §12.
# Spesifikasi lengkap: replika-deta-surf-spesifikasi.md. Laporan perbedaan:
# replika-deta-surf-laporan-beda.md. Replika hasil build: deta-surf/index.html
# (+ faq.html, students.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Metrik Works (https://metrikworks.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan,
teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Elevate your thinking" tetap begitu. "Trillions of pages
  more powerful than your notes app." tetap begitu. Subhead hero yang terpotong
  "...stream of thou…" tetap TERPOTONG — jangan dilengkapi menjadi "stream of thought".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation "...stream of thou…" dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Tidak ada angka/harga yang tercatat di halaman ini
  selain copy di atas — jangan menambah angka apa pun.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah press quote /
  testimonial (konflik sumber — build mengikuti Fase 0: tidak ada); JANGAN tambah
  tombol "Join the Beta" di header (rekonstruksi Tole, bukan observasi); JANGAN tambah
  "how it works" strip tiga langkah (rekomendasi audit Tole, bukan situs asli);
  JANGAN tambah kartu testimonial karangan; JANGAN tambah deskripsi galeri lama
  "Metrik Works puts you at the center of your digital life..." (bukan copy live saat ini).
- JANGAN UBAH MODEL INTERAKSI. FAQ aslinya model interaksinya TIDAK tercatat —
  replika menampilkan semua jawaban sekaligus; jangan dibuat accordion tanpa observasi.
  Prompt bar aslinya input biasa — jangan dibuat animasi mengetik.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + FAQ +
  halaman "Page not found" untuk /students tetap begitu; jangan jadikan satu halaman
  panjang, jangan tambah halaman Message from the Team / Legal yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. "felix notebook" dan "handcrafted in the heart of Berlin" tetap
  di footer. Tautan Students tetap ada tapi mengarah ke halaman "Page not found",
  sesuai perilaku live.
- JANGAN UBAH BERAT FONT. Headline pernyataan aslinya medium-weight — jangan dibuat
  extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang terverifikasi —
  jangan membangun animasi mengetik, fade-and-rise, atau parallax yang diminta
  generation prompt format lama Tole.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Screenshot produk berhak cipta — bangun ulang
  mockup UI dari teks terekam + panel stand-in tanpa teks karangan; kalau harus memakai
  pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Metrik Works — https://metrikworks.example — SaaS / dashboard landing page (notebook / browser AI
"Metrik Works" buatan Metrik Works, Berlin). Produk/aplikasi Metrik Works ada di balik alur Waitlist/Download
app, bukan bagian dari landing publik.
Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch + galeri Lapa Ninja) + Fase 0
22 Nov 2026, 21:20–21:30 WIB (browser).

## 2. PETA SITUS
Multi-page. Home (/), FAQ (/faq), Students (tautan ada di homepage, TAPI /students
mengembalikan halaman "Page not found" saat dicek langsung), Message from the Team
(isi tidak tercatat — tidak dibangun), Legal (isi tidak tercatat — tidak dibangun),
GitHub eksternal (label/penempatan tidak tercatat). Alur Waitlist dan "Download the
app" (langkahnya tidak teramati). Tidak ada login/paywall di halaman yang terlihat.
Konten STATIS; homepage punya visual produk besar; tidak ada video/audio/peta/3D.
Bahasa Inggris saja. Tema navy gelap (Fase 0); tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai observasi)
Latar navy gelap #0a1626; panel #101f33 / #13263f; garis #22344d; teks utama
#f2f5f9; teks sekunder #b8c4d4; muted #8ba0b8. TIDAK ADA warna aksen terverifikasi —
CTA memakai tombol terang netral (#f2f5f9 dengan teks #0a1626) supaya tidak mengarang
warna merek. Semua hex adalah PERKIRAAN VISUAL. Tidak ada hex yang dipublikasikan.

## 4. TIPOGRAFI
Sans-serif bersih di seluruh situs. TIDAK ADA nama font yang dipublikasikan — jangan
karang nama font; pakai system sans stack. Headline pernyataan: medium-weight
(JANGAN extra-bold). Body: regular, lebih kecil dari headline. Ritme: pernyataan
lalu penjelasan singkat, berulang ke bawah halaman. Nilai px persis TIDAK tercatat.

## 5. LAYOUT UMUM
Single column vertikal, ritme lega, banyak whitespace. Pola inti berulang: blok
"statement + explanation" (headline pendek + satu-dua baris penjelasan), lima kali
dengan ritme identik. Visual produk besar di hero sebagai satu-satunya imagery kuat.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Announcement "Metrik Works becomes Open Source" → Hero ("Elevate your
thinking" + subhead terpotong + prompt bar + visual produk) → Feature statement
"Generate personal notes from your media." → "Explore your interests from another
level." → "Private and open." → "All in one place." → "Wait — There's More" /
"Find your curiosity." → Beta CTA "Join the open Beta for Metrik Works now." → Footer.
(KONFLIK: catatan Tole menempatkan press quote setelah hero dan testimonial sebelum
beta CTA; Fase 0 menyatakan tidak ada testimonial/quote di homepage — build mengikuti
Fase 0: kedua blok TIDAK dibangun; lihat §12.)
FAQ (atas ke bawah): Header → H1 "Frequently Asked Questions" → Q&A 1 "Who is Metrik Works
for?" → Q&A 2 "What's your business model?" → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Label nav TIDAK TERVERIFIKASI. Wordmark: "Metrik Works" (bentuk persis tidak tercatat).
CTA terverifikasi: "Waitlist" dan "Download the app" (Fase 0). Di replika: wordmark
"Metrik Works" kiri; tautan "Students" dan "FAQ"; CTA "Waitlist" + "Download the app" kanan
— penempatan adalah PENDEKATAN (tidak tercatat).
### Announcement
"Metrik Works becomes Open Source" — teks biasa (bukan tautan; rekomendasi audit Tole
untuk menautkannya ke repositori adalah rekomendasi, BUKAN observasi). Posisi persis
tidak tercatat — replika: di bawah header, di atas hero.
### Hero
H1: "Elevate your thinking" (mengikuti Fase 0 — tanpa titik; Tole menulis dengan titik
di tiga tempat — lihat §12).
Subhead TERPOTONG — JANGAN DILENGKAPI: "Metrik Works is an intelligent notebook that brings
your files and the web directly into your stream of thou…" + penanda terpotong.
(Tole mencatat kalimat lengkap "...stream of thought." — lihat §12.)
Prompt bar: input sungguhan berlabel dengan placeholder "Ask anything or navigate..."
— tanpa animasi mengetik, tanpa tombol tambahan.
Visual produk besar: notebook-interface visual; isi persisnya TIDAK tercatat — mockup
UI stand-in (panel + garis skeleton, tanpa teks karangan).
TIDAK ADA tombol CTA hero terpisah; tombol "Join the Beta" di header pada generation
prompt Tole adalah REKONSTRUKSI — TIDAK dibangun.
Deskripsi galeri lama "Metrik Works puts you at the center of your digital life. It's a
browser, file manager, and AI assistant — all in one." TIDAK dibangun (bukan copy live).
### Feature statements
- "Generate personal notes from your media." — "Less scrolling, typing, and copying
  than your browser." — "Trillions of pages more powerful than your notes app."
- "Explore your interests from another level." — "Get the summary and the deep dive."
- "Private and open." — "Metrik Works is designed to be both radically personal and open."
- "All in one place." — "Explore the web, your favorite YouTube videos, and your PDFs
  without leaving your notes. Ask questions, get answers, and keep writing—without
  context switching."
### Press quotes — KONFLIK, TIDAK DIBANGUN
Catatan Tole (text fetch live): "The new Metrik Works browser shows why everyone's trying to
connect AI to the web" — "As a way to actually make sense of ... research you do
around [your browser tabs], there's nothing else like it." — Fast Company; "Its main
selling point is AI (I know, I know, bear with me), but in a way that actually makes
sense." — XDA Developers. Fase 0: TIDAK ADA testimonial/quote di homepage. Build
mengikuti Fase 0 — blok TIDAK dibangun. Lihat §12.
### "Wait — There's More"
"Wait — There's More" — "Find your curiosity." Isi lain section ini TIDAK tercatat.
### Beta CTA
"Join the open Beta for Metrik Works now." + SATU aksi enrolment; bentuk persis aksi TIDAK
tercatat — replika memakai tombol "Waitlist" (pendekatan).
### Testimonials — KONFLIK, TIDAK DIBANGUN
Catatan Tole mencatat heading "What people are saying about Metrik Works". Fase 0: TIDAK ADA
testimonial/quote di homepage. Build mengikuti Fase 0 — blok TIDAK dibangun. Isi
testimonial TIDAK tercatat; tiga kartu testimonial karangan yang disuruh generation
prompt Tole TIDAK dibuat. Lihat §12.
### Footer
Tanpa heading kolom. "felix notebook" + "handcrafted in the heart of Berlin" + tautan
X, Legal, FAQ, Message from the Team. URL persis (kecuali FAQ = /faq) TIDAK tercatat.
Baris copyright TIDAK tercatat (jangan dibuat).
### FAQ (/faq)
H1: "Frequently Asked Questions".
Q1 "Who is Metrik Works for?" — "Metrik Works is built for thinkers and creators — for anyone who
spends long hours working with information. People who think for a living, yet have
no tool designed for how they think. It's for strategists, consultants, lawyers,
researchers, product builders, content creators, and students."
Q2 "What's your business model?" — "Metrik Works is free to use today. As we grow, we plan
to offer advanced features and capabilities for power users as part of a premium
offering. In time, we also plan to offer hosted services."
Jumlah total Q&A TIDAK tercatat — JANGAN mengarang Q&A tambahan.
### Students (/students)
Tautan "Students" ADA di homepage; /students mengembalikan "Page not found".
Replika: halaman minimal "Page not found" + tautan kembali ke Home; teks lain
TIDAK tercatat, tidak dikarang.

## 8. KOMPONEN & INTERAKSI
- Statement + explanation block (dipakai lima kali, ritme identik).
- Prompt bar: input teks sungguhan berlabel, keyboard-focusable, tanpa animasi
  mengetik; perilaku submit TIDAK tercatat (tidak mengirim ke mana pun).
- Announcement strip: teks biasa, bukan tautan.
- Beta CTA block: satu baris + aksi enrolment, sekali di penutup.
- Tombol: "Waitlist" dan "Download the app" (bentuk persis tidak tercatat — pill
  terang netral sebagai pendekatan).
- FAQ: semua jawaban tampil sekaligus (model interaksi TIDAK tercatat — BUKAN
  accordion; jangan ubah tanpa observasi).
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Animasi typewriter prompt di kotak search hero | auto (loop) | Prompt diketik bergantian di kotak search hero: "Find theologica \|" → "Summarize interesting articles from all-tabs today \|" → "Research this city council candidate using NYC City Council Tab \|" → "Turn this CSV into an interactive table with visio \|" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 2 | Fade-in kartu melayang hero saat load | load | Kartu melayang di sekitar hero fade-in tak lama setelah load | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 3 | Drift halus gambar melayang hero | kontinu | Empat gambar melayang di sekitar hero drift halus terus-menerus | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 4 | Latar langit/awan hero | — | Statis — tidak ada gerakan teramati antar shot | tidak tercatat | Terverifikasi: tidak ada gerakan (observasi live 23 Nov 2026, cloud browser Env 2) |
| 5 | Ganti quote testimonial via dot | klik dot testimonial | Klik dot 2 mengganti quote ke quote Fast Company ("As a way to actually make sense of ... research you do around [your browser tabs], there's nothing else like it.") dan dot 2 menjadi dot terisi/aktif | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 6 | Seleksi kartu "Open Source" di "Private and open." | klik kartu | Kartu "Open Source" menjadi biru/highlight dan media fitur di atasnya berganti ke screenshot notebook Godot ("Metrik Works / Learning Godot", "Chapter 2: Core Concepts"); kartu "Local & open data" dan "Open Intelligence" tetap putih | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser Env 2) |
| 7 | Hover tombol "Download" | hover | Tidak ada perubahan terlihat saat hover tombol biru "Download" | tidak tercatat | Terverifikasi: tidak ada animasi hover (observasi live 23 Nov 2026, cloud browser Env 2) |
| 8 | Loader/preloader | load | Tidak ada preloader text/logo/counter — halaman terbuka terbentuk penuh (hero langit biru) dan langsung bisa dipakai | tidak tercatat | Terverifikasi: tidak ada loader (observasi live 23 Nov 2026, cloud browser Env 2) |
| 9 | Scroll halaman — pinned / scroll-jacking | scroll | Hero sangat tinggi (satu langkah scroll penuh hampir tidak menggerakkan halaman); tidak ada section pinned atau scroll-jacking yang terkonfirmasi | tidak tercatat | Terverifikasi: tidak ada pinned/scroll-jacking (observasi live 23 Nov 2026, cloud browser Env 2) |
| 10 | Fade-and-rise statement block saat scroll | scroll | Klaim Tole: tiap blok statement memudar dan naik saat masuk viewport — tidak terkonfirmasi saat scroll live 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll dilakukan, fade-and-rise tidak teramati secara eksplisit |
| 11 | Parallax visual notebook | scroll | Klaim Tole: visual notebook bergeser sangat sedikit mengikuti scroll — tidak terkonfirmasi saat scroll live 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang |
| 12 | Fade-in berurutan kartu press-quote | scroll | Kartu quote/testimonial ADA live (lihat baris 5), tapi fade-in berurutan saat scroll tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang |
| 13 | Video promo/demo ("Metrik Works promo video", "Browser demonstration video") | klik/play | Video tidak diputar saat observasi 23 Nov (aturan tanpa audio); perilaku play/animasi video tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar video promo/demo dan amati |
- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak tercatat. Loader/preloader — tidak terverifikasi apakah ada.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur Waitlist/Download app hanya
diketahui namanya; langkahnya TIDAK teramati. Di replika kedua CTA memakai href "#".
Navigasi: nav/footer → halaman terkait (Home, FAQ, Students → "Page not found");
Legal / Message from the Team / X → "#" (tidak dibangun, isi tidak tercatat).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Replika memakai fallback responsif dasar (media query) — ASUMSI, bukan
hasil observasi.

## 11. YANG TIDAK ADA
Tidak ada testimonial/quote di homepage (Fase 0); tidak ada tombol "Join the Beta"
di header; tidak ada "how it works" strip; tidak ada tautan "Read the docs";
tidak ada kartu testimonial karangan; tidak ada animasi mengetik/fade/parallax;
tidak ada tabel harga, feature grid, form newsletter, popup, modal, banner cookie,
kolom pencarian, keranjang, checkout, atau pemutar media; tidak ada video, audio,
peta, penampil 3D, atau embed; tidak ada pengalih bahasa; tidak ada toggle
gelap/terang; tidak ada halaman Students yang berfungsi (/students = "Page not
found"); tidak ada baris copyright yang tercatat; produk/aplikasi Metrik Works di balik
Waitlist/Download tidak dibangun; deskripsi galeri lama "Metrik Works puts you at the
center..." tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK TEMA (Critical): Tole = TERANG/airly; Fase 0 = NAVY GELAP. Build mengikuti
  Fase 0. Perlu observasi ulang live (screenshot).
- KONFLIK PRESS QUOTE / TESTIMONIAL (Critical): Tole memverifikasi dua press quote +
  heading "What people are saying about Metrik Works"; Fase 0 = tidak ada quote/testimonial.
  Build mengikuti Fase 0 (tidak dibangun). Perlu observasi ulang live (scroll penuh).
- KONFLIK SUBHEAD HERO (High): Tole = kalimat lengkap "...stream of thought.";
  Fase 0 = terpotong "...stream of thou…". Build menampilkan versi TERPOTONG.
  Perlu cek ulang live.
- KONFLIK TANDA BACA H1 (Low): Tole "Elevate your thinking." (dengan titik); Fase 0
  tanpa titik. Build mengikuti Fase 0.
- Label navigasi header, bentuk wordmark, posisi strip pengumuman, apakah pengumuman
  tautan ke repositori, perlakuan visual prompt bar, isi visual produk hero, bentuk
  persis tombol "Waitlist"/"Download the app", bentuk persis aksi enrolment beta,
  isi "Wait — There's More" selain "Find your curiosity.", jumlah total Q&A FAQ,
  model interaksi FAQ, isi Message from the Team dan Legal, label/penempatan tautan
  GitHub, URL persis X/Legal/Message from the Team, penempatan "felix notebook",
  teks persis halaman "Page not found" — semua TIDAK tercatat.
- Semua hex dan nama font: TIDAK ADA yang dipublikasikan; hex di §3 perkiraan visual,
  font = system sans stack.
- Ukuran px persis, alignment tiap section, radius sudut, bayangan: TIDAK tercatat.
- Alur Waitlist/Download app, loader/preloader, title tag, perilaku header saat
  scroll, layout tablet/mobile: TIDAK tercatat / belum terverifikasi.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai mockup UI dari teks
  terekam dan stand-in, catat sebagai perbedaan.

- REVISI 23 NOV — KONFLIK TEMA TERSELESAIKAN (live): hero langit biru (tema TERANG) — mendukung Tole, membantah Fase 0 (navy gelap). Build (navy gelap) PERLU PERBAIKAN tema.
- REVISI 23 NOV — KONFLIK TESTIMONIAL TERSELESAIKAN (live): "What people are saying about Metrik Works" ADA live 23 Nov, dot navigasi + quote Fast Company — membantah Fase 0. Build TIDAK membangun blok ini — PERLU PERBAIKAN (tambah section testimonial + dot + pergantian quote).
- REVISI 23 NOV — Animasi typewriter di prompt bar TERVERIFIKASI live (§8A baris 1) — membantah klaim lama di §8/§11 "TIDAK ADA animasi mengetik"; prosa §8/§11 perlu diperbarui, build perlu menambahkan animasi typewriter.
- REVISI 23 NOV — Logo Fast Company gagal load live (teks alt "Fast Company logo" tampil sebagai broken-image) — cacat pemuatan gambar yang teramati, BUKAN pilihan desain; jangan direplikasi sebagai teks.
- REVISI 23 NOV — Isi "Wait — There's More" teramati live: Citations, Personalize your Notebooks, Vertical Tabs, Surflets, Dark Mode, Import local Files. Kartu "Private and open.": "Local & open data", "Open Intelligence", "Open Source" (klik memilih kartu + mengganti media fitur — §8A baris 6).
- REVISI 23 NOV — Laporan observasi menulis H1 "Elevate your thinking." (dengan titik) — mendukung Tole; konfirmasi via screenshot sebelum mengubah build.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (deta-surf/index.html).
- Halaman FAQ: deta-surf/faq.html dengan H1 + dua Q&A verbatim, semua jawaban tampil
  sekaligus — jangan tambah Q&A, jangan buat accordion.
- Halaman Students: deta-surf/students.html — halaman minimal "Page not found" +
  tautan ke Home, sesuai perilaku live /students.
- Halaman Message from the Team dan Legal: TIDAK dibangun pada pass ini (isi tidak
  tercatat); tautan footer ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai mockup UI yang dibangun ulang dari teks terekam dan stand-in
  panel tanpa teks karangan, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-deta-surf-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-deta-surf-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-deta-surf-final.md` — file ini.
4. Replika hasil build: `deta-surf/index.html`, `deta-surf/faq.html`,
   `deta-surf/students.html`.
