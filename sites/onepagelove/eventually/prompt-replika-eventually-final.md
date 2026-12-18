# PROMPT FINAL — REPLIKA 1:1 Vespera 940 (vespera940.example)
# URL: https://vespera940.example (redirect dari vespera940.example)
# JENIS SITUS: Company profile / landing page (ekstensi Chrome yang memunculkan kembali
# bookmark X/Twitter yang disimpan; SaaS dengan email pengingat berbayar)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026,
# 21:20–21:27 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — jangan
# klaim hex atau nama font apa pun. Semua warna di bawah adalah perkiraan visual.
# Spesifikasi lengkap: replika-eventually-spesifikasi.md. Laporan perbedaan:
# replika-eventually-laporan-beda.md. Replika hasil build:
# Vespera 940/index.html (+ privacy.html, terms.html).
# Entri galeri One Page Love TIDAK TERVERIFIKASI (fetch halaman detail galeri
# mengembalikan konten Carrd Templates yang tidak terkait).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Vespera 940 (https://vespera940.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Your bookmarks, finally revisited." tetap begitu.
  "Vespera 940 backs up your X bookmarks and brings them back when you'll actually read
  them." tetap begitu. "Save posts from X in one click. Every day, get a few back in your
  inbox. No algorithms, no feeds, no doomscrolling." tetap begitu. Teks kartu fitur yang
  terpotong ("Vespera 940 quietly syncs new bookmarks from your X account…") tetap
  terpotong seperti tercatat — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — jangan mencari-cari
  yang "diperbaiki".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$7/month" dan "$49/year" (Stripe, dari Terms)
  jangan diubah; "Last updated: August 7, 2026" jangan diubah; "©2026 Vespera 940"
  jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah baris harga di
  homepage (harga hanya dinyatakan di Terms) dan JANGAN tambah mockup sample-email
  di luar visual simulasi yang sudah tercatat — meskipun audit format lama
  merekomendasikannya. JANGAN bangun halaman login ("Sign-in with X" hanya gerbang
  akun, tidak dibangun). JANGAN bangun nav atas — situs asli TIDAK punya nav atas.
- JANGAN UBAH MODEL INTERAKSI. Kartu fitur aslinya tampilan statis — jangan dibuat
  accordion/tab. Tombol "Remind me Tomorrow" aslinya bagian dari visual simulasi —
  jangan dibuat aksi yang berfungsi bila perilakunya tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Efektif satu halaman + halaman legal (Privacy,
  Terms) tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman lain.
- JANGAN PINDAH ELEMEN. Tagline "Crafted for people with overflowing bookmark folders"
  dan "©2026 Vespera 940" tetap di footer, bukan di hero atau section lain.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Teks yang teramati adalah teks keadaan akhir yang
  bisa dibaca; jangan bekukan fragmen animasi ("5 bookmarks worth revisiting", kata
  "now" yang menggantung) sebagai teks final.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto berhak cipta (dan screenshot email asli)
  — bangun ulang visual simulasi dari teks terekam; kalau harus memakai pengganti,
  catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# KONFLIK SUMBER — BACA DULU (build mengikuti FASE 0)
Catatan Tole (text/DOM fetch) dan Fase 0 (browser live) BERTENTANGAN pada hero,
struktur homepage, imagery, dan harga. Build mengikuti FASE 0 (observasi browser
live, paling baru dan paling visual):
- Hero Fase 0: H1 "Your bookmarks, finally revisited." — BUKAN "Vespera 940 | Revisit
  your saved tweets" (Tole) dan BUKAN copy "Bet you have hundreds of saved tweets…"
  (Tole). Tombol Fase 0: "Install Vespera 940 (free)" + "Install the Chrome extension"
  — BUKAN "Download Chrome Extension" (Tole).
- Struktur Fase 0: 4 kartu fitur + visual simulasi — BUKAN baris "5 bookmarks worth
  revisiting" + penjelasan panjang + CTA kedua (Tole), dan Tole mengklaim "no feature
  grid" (konflik dengan 4 kartu fitur Fase 0).
- Imagery Fase 0: kartu UI simulasi bookmark-X kecil (tombol "Remind me Tomorrow") +
  gambar screenshot email — BUKAN foto-foto balon (Tole).
- Harga Fase 0: $7/month atau $49/year (Stripe), dinyatakan di Terms — BUKAN
  "$4.08 to $7" (metadata fetch Tole).
Teks Tole-only di atas TIDAK dibangun; konfliknya dicatat di spesifikasi section 12
dan laporan verifikasi.

# FASE 0 — JENIS SITUS & PETA SITUS
- Jenis: company profile / landing page (ekstensi Chrome yang memunculkan kembali
  bookmark X/Twitter yang disimpan; SaaS dengan email pengingat berbayar).
- Arsitektur: efektif satu halaman + halaman legal. Tanpa nav atas. Homepage (/) +
  Privacy (/privacy) + Terms (/terms). Login lewat "Sign-in with X" (gerbang akun,
  tidak dipakai, tidak dibangun).
- Konten statis; homepage menampilkan kartu UI simulasi bookmark-X kecil (tombol
  "Remind me Tomorrow") dan gambar screenshot email. Tidak ada video, audio, peta,
  atau 3D. Inggris saja. Tema terang, tanpa toggle.

# FASE 1 — OBSERVASI (fakta verbatim)
## Hero (homepage)
- H1: "Your bookmarks, finally revisited."
- Subhead: "Vespera 940 backs up your X bookmarks and brings them back when you'll actually read them."
- Tombol: "Install Vespera 940 (free)", "Install the Chrome extension" (keduanya ke Chrome Web Store; URL listing persis tidak tercatat).
## Kartu fitur (4 kartu, homepage)
1. "Read them later — for real" — "Save posts from X in one click. Every day, get a few back in your inbox. No algorithms, no feeds, no doomscrolling."
2. "Sync that just works" — "Vespera 940 quietly syncs new bookmarks from your X account…" (TERPOTONG seperti tercatat — jangan dilengkapi)
3. "Never forget a link again" — "Every bookmark stays in your searchable archive…" (TERPOTONG seperti tercatat — jangan dilengkapi)
4. "Stay private" — "Your bookmarks are yours…" (TERPOTONG seperti tercatat — jangan dilengkapi)
## Visual simulasi (homepage)
- Kartu UI simulasi bookmark-X kecil, dengan tombol "Remind me Tomorrow".
- Gambar screenshot email. Isi persis di dalam kartu simulasi dan screenshot email TIDAK tercatat — pakai stand-in yang diberi penanda.
## Footer (semua halaman, satu baris inline, tanpa kolom)
- Tautan (urutan ini): Chrome Web Store · Contact · Privacy policy · Terms of service
- "©2026 Vespera 940"
- Tagline: "Crafted for people with overflowing bookmark folders"
## Privacy (/privacy)
- H1: "Privacy Policy" — "Last updated: August 7, 2026"
- Paragraf pertama: "This Privacy Policy describes how Becomes Tech, LLC ("Vespera 940", "we", "us", "our") collects, uses, and shares information when you use our browser extension, website, and related services (collectively, the "Service")."
- Isi selebihnya TIDAK tercatat — beri penanda, jangan dikarang.
## Terms (/terms)
- H1: "Terms of Service" — "Last updated: August 7, 2026"
- Paragraf pertama: "These Terms of Service ("Terms") are a binding agreement between you and Becomes Tech, LLC ("Vespera 940", "we", "us", "our"), a Delaware limited liability company. They govern your use of the Vespera 940 browser extension, website, and related services (collectively, the "Service")."
- Harga (dinyatakan di Terms): $7/month atau $49/year (Stripe). Redaksi persis klausul harga TIDAK tercatat — catat sebagai fakta dengan penanda, jangan karang redaksi klausulnya.
- Isi selebihnya TIDAK tercatat — beri penanda, jangan dikarang.
## Operator
- Becomes Tech, LLC, 1111b South Governors Avenue, Dover, DE 19904, United States; hello@vespera940.example.
## Warna & tipografi
- Tidak ada hex atau nama font yang dipublikasikan — jangan klaim. Latar putih /
  sangat terang (perkiraan visual), teks near-black (perkiraan visual), satu aksen
  lembut dan kalem hanya untuk tombol download (warna persis tidak terverifikasi).
  Headline percakapan, plain-spoken, bukan display line yang berteriak; body kecil
  dan langsung. Berat font tidak tercatat.
## Yang TIDAK ADA
- Tidak ada nav atas; tidak ada testimonial/quote di homepage; tidak ada video, audio,
  peta, atau 3D; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada
  form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter,
  atau halaman login.

# FASE 2 — SPESIFIKASI
Tulis spesifikasi dengan 12 section baku Moy v2 (IDENTITAS, PETA SITUS, PALET WARNA,
TIPOGRAFI, LAYOUT UMUM, URUTAN SECTION PER HALAMAN, PER SECTION, KOMPONEN &
INTERAKSI, ALUR, RESPONSIF, YANG TIDAK ADA, YANG BELUM PASTI) — lihat
replika-eventually-spesifikasi.md sebagai hasil yang sudah ditulis untuk situs ini.

# FASE 3 — BANGUN 1:1 (dari spesifikasi saja)
- Bangun homepage (index.html) + privacy.html (/privacy) + terms.html (/terms),
  self-contained, inline CSS+JS.
- Gambar berhak cipta diganti pengganti paling mirip dan dicatat sebagai perbedaan.
- Verifikasi build: parse HTML bersih + cek string verbatim kunci sebelum selesai.

# FASE 4 — VERIFIKASI
- Bandingkan replika vs situs asli berdampingan, halaman demi halaman, section demi
  section. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di
  situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
  (Critical/High/Medium/Low). Lihat replika-eventually-laporan-beda.md sebagai hasil
  yang sudah ditulis untuk situs ini. Perbandingan berdampingan LIVE belum dilakukan
  pada pass ini — catat itu di laporan.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan/elemen.
Klaim lama yang TIDAK terverifikasi di observasi: 4 (baris 1–4). Sumber observasi live: inspeksi animasi Fase 2 batch 11, 23 Nov 2026 (cloud browser Environment 1; DevTools tidak bisa dibuka — semua durasi/easing "tidak tercatat" kecuali yang terukur dari pengamatan).

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kalimat hero beranimasi kata per kata | load | Kalimat hero muncul kata demi kata saat load; fragmen "5 bookmarks worth revisiting" dan kata "now" yang menggantung tercatat sebagai fragmen kalimat animasi ini | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; live 23 Nov headline memang memakai copy Tole, tapi rise/fade per kata tidak tertangkap — lihat baris 7) |
| 2 | Foto balon melayang perlahan ke atas | auto | Foto-foto kecil balon melayang sangat pelan ke atas; keberadaan foto balon sendiri konflik dengan Fase 0 yang mencatat kartu simulasi bookmark + screenshot email | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; live 23 Nov tidak ada foto balon — preview berupa satu foto landscape berkabut/hijau, lihat baris 12) |
| 3 | Section fade-in saat scroll | scroll | Section muncul dengan fade-in saat digulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Tombol download hover lift | hover | Tombol download terangkat lembut saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Klik tombol "Remind me Tomorrow" | klik | Tombol di kartu simulasi bookmark-X berubah atau memicu aksi saat diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol "Remind me Tomorrow", catat perubahan visual atau aksi yang terjadi |
| 6 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |
| 7 | Headline saat load | load | Headline live "Bet you have hundreds of [bookmark] saved tweets. Use Vespera 940 to actually [brain] revisit them." — kata-katanya span terpisah di page; sudah utuh di tempat saat load, tidak ada rise/fade yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: reload 2× dari frame pertama, catat apakah ada rise/fade per kata; kata-kata span terpisah hanya teramati di kode (code-only), bukan sebagai gerakan |
| 8 | Munculnya notifikasi mail | load dan/atau scroll (pemicu tidak terisolasi) | Kartu kecil di kanan atas preview produk: ikon mail, "5 bookmarks worth revisiting", "Vespera 940 — A few things you saved and meant to come back to.", "now". Kartu tidak ada di view load/scroll pertama dan hadir di view berikutnya; muncul dalam ~1 menit setelah load | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026 — kemunculan; pemicu delay waktu vs scroll BELUM TERAMATI) |
| 9 | Pembukaan dialog Inbox | klik notifikasi mail | Jendela "Inbox" di tengah terbuka di atas foto preview, dengan header From/Subject/Date/To dan tweet pertama (Thijs @cdngdev: "The best time to grow was 5 years ago…"); scale/fade/slide pembukaan tidak tertangkap frame-by-frame | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026) |
| 10 | Penutupan dialog Inbox | klik ✕ | Dialog menghilang; kartu notifikasi mail tetap terlihat — kemunculan tidak berbalik | tidak tercatat | Terverifikasi (observasi live Fase 2 batch 11, 23 Nov 2026) |
| 11 | Tombol "Revisit balloon" (emoji otak) | klik | Klik tidak menghasilkan perubahan terlihat di view berikutnya — headline, emoji otak, dan posisi tombol tidak berubah; gerakan singkat apa pun tidak tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol dan rekam/amati frame-by-frame apakah ada gerakan singkat atau perubahan state; JANGAN klaim tombol tidak berfungsi |
| 12 | Foto preview produk | — (statis) | Foto landscape tinggi berkabut/hijau di bawah headline; statis — satu gambar tinggi, bukan slideshow (bagian atas kabut abu-abu, bagian bawah bukit hijau) | tidak tercatat | Terverifikasi (statis; observasi live Fase 2 batch 11, 23 Nov 2026) |

# YANG BELUM PASTI (jangan dikarang — lihat spesifikasi section 12)
- Konflik hero, struktur homepage, imagery (balon vs simulasi bookmark + screenshot
  email), dan harga (Tole vs Fase 0) — perlu observasi ulang live.
- Isi lengkap kartu fitur 2–4, isi kartu simulasi bookmark, isi screenshot email,
  isi legal selain paragraf pertama, redaksi persis klausul harga.
- URL persis listing Chrome Web Store; tujuan persis tautan "Contact"; lokasi persis
  "Sign-in with X"; title tag; loader (tidak terverifikasi apakah ada); layout
  tablet/mobile (belum terverifikasi); metrik layout (lebar container, padding,
  radius sudut).
- Semua hex adalah perkiraan visual; tidak ada nama font yang dipublikasikan.

- REVISI 23 NOV (Fase 2 batch 11, observasi live 23 Nov 2026): headline live adalah copy versi Tole — "Bet you have hundreds of [bookmark] saved tweets. Use Vespera 940 to actually [brain] revisit them." — BUKAN H1 Fase 0 "Your bookmarks, finally revisited."; live juga teramati notifikasi mail yang muncul (~1 menit setelah load, pemicu delay vs scroll tidak terisolasi), dialog "Inbox" yang terbuka saat notifikasi diklik dan tertutup saat ✕ diklik (notifikasi tetap terlihat), tombol "Revisit balloon" (emoji otak) yang tidak menunjukkan perubahan terlihat, dan satu foto preview landscape tinggi berkabut/hijau yang statis. Ini BERTENTANGAN dengan struktur Fase 0 (4 kartu fitur + kartu simulasi bookmark-X + screenshot email) yang diikuti build saat ini — lihat spesifikasi section 12 dan laporan beda, Revisi 23 Nov. Identitas situs TERKONFIRMASI live sebagai ekstensi Chrome yang meng-email tweet/bookmark yang disimpan — BUKAN aplikasi kalender/scheduling; tidak ada koreksi identitas yang diperlukan di dokumen ini (sudah menyebut ekstensi Chrome sejak awal).
