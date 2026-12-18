# SPESIFIKASI REPLIKA — Vespera 940 (vespera940.example)
# URL: https://vespera940.example (redirect dari vespera940.example)
# JENIS SITUS: Company profile / landing page (ekstensi Chrome yang memunculkan kembali
# bookmark X/Twitter yang disimpan; SaaS dengan email pengingat berbayar)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0:
# 22 Nov 2026, 21:20–21:27 WIB (browser, One Page Love batch 23–30)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan untuk situs ini —
# tidak ada hex atau nama font yang diklaim di dokumen ini, kecuali perkiraan visual
# yang ditandai eksplisit sebagai PERKIRAAN VISUAL.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/25-eventually/prompt.md
# (catatan Fase 1 Tole) dan
# ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md
# (Fase 0, bagian 3. Vespera 940).
# PENTING: entri galeri One Page Love TIDAK TERVERIFIKASI — fetch halaman detail
# galeri pada 22 Nov 2026 mengembalikan konten Carrd Templates yang tidak terkait,
# sehingga tanggal galeri, kategori, typeface, dan style tidak bisa diverifikasi dari
# galeri. Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026).
# KONFLIK SUMBER: catatan Tole dan Fase 0 berbeda pada beberapa poin (lihat section 12).
# Build mengikuti FASE 0 (observasi browser live, paling baru dan paling visual).

---

## 1. IDENTITAS
- Nama situs: Vespera 940
- URL: https://vespera940.example (redirect dari vespera940.example)
- JENIS SITUS: Company profile / landing page — ekstensi Chrome yang memunculkan kembali bookmark X/Twitter yang disimpan; SaaS dengan email pengingat berbayar. Produknya: ekstensi Chrome kecil yang membackup bookmark X dan mengemailkannya kembali saat pengguna sempat membacanya.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:27 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual); Fase 0 dari pembukaan homepage dan halaman legal di browser.
- Operator: Becomes Tech, LLC, 1111b South Governors Avenue, Dover, DE 19904, United States; hello@vespera940.example.

## 2. PETA SITUS
- Arsitektur: EFEKTIF SATU HALAMAN + HALAMAN LEGAL. Homepage adalah satu halaman pendek; halaman anak hanya Privacy (/privacy) dan Terms (/terms).
- Tanpa nav atas — tidak ada menu navigasi di homepage maupun halaman legal.
- Halaman yang dibangun pada pass ini: homepage (/), Privacy (/privacy), Terms (/terms).
- Footer (satu baris inline, tanpa kolom): Chrome Web Store · Contact · Privacy policy · Terms of service, "©2026 Vespera 940", tagline "Crafted for people with overflowing bookmark folders".
- Halaman login/paywall: login lewat "Sign-in with X" (gerbang akun, tidak dipakai saat observasi). Halaman login TIDAK dibangun — lokasi persis tautan "Sign-in with X" di halaman tidak tercatat (lihat section 12).
- Sifat konten: sebagian besar konten marketing STATIS. Homepage menampilkan kartu UI simulasi bookmark-X kecil (dengan tombol "Remind me Tomorrow") dan gambar screenshot email. Tidak ada live data feed, kalkulator harga, atau data pengguna yang teramati. Tidak ada video, audio, peta, atau 3D yang teramati. Bahasa: Inggris saja — tidak ditemukan pemilih bahasa. Tema: terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai dari stylesheet)
- Latar: putih / sangat terang (perkiraan visual: #ffffff) — tidak ada hex yang dipublikasikan.
- Teks utama: gelap / near-black (perkiraan visual: #111111) — tidak ada hex yang dipublikasikan.
- Teks sekunder: abu-abu sedang (perkiraan visual) — tidak ada hex yang dipublikasikan.
- Aksen: satu aksen lembut dan kalem hanya untuk tombol download (per catatan Tole: "one soft, muted accent only for the download button") — warna persisnya TIDAK terverifikasi; replika memakai aksen gelap netral agar tidak mengarang warna.
- Tidak ada warna lain yang terverifikasi; tidak ada gradien yang tercatat.
- Catatan Tole: "The tone of the copy is calm and gentle … which suggests a soft, light visual treatment, but that is an inference from copy tone, not a verified visual fact." — inferensi itu TIDAK dipakai sebagai fakta warna.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan untuk situs ini — jangan karang nama font.
- Headline bersifat percakapan dan plain-spoken, "set as a short paragraph rather than a shouty display line" (per catatan Tole) — bukan display line yang berteriak.
- Body copy kecil dan langsung (small and direct).
- Berat font: tidak tercatat — jangan menebak berat; replika memakai berat regular untuk body dan semibold sedang untuk headline, dan mencatatnya sebagai pendekatan (lihat section 12).
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Satu kolom terpusat, halaman pendek dan minimal — "unusually short" (per catatan Tole): hero → kartu fitur → visual simulasi → footer.
- Tanpa nav atas; tanpa kolom footer; footer satu baris inline.
- Lebar maksimum container, padding sisi, jarak antar-section, dan radius sudut TIDAK tercatat di kedua sumber — lihat section 12; replika memakai container sempit terpusat sebagai pendekatan.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — mengikuti FASE 0:
1. Hero — H1 + subhead + dua tombol install
2. Kartu fitur (4 kartu)
3. Visual simulasi — kartu UI simulasi bookmark-X kecil (tombol "Remind me Tomorrow") dan gambar screenshot email
4. Footer — satu baris inline (Chrome Web Store · Contact · Privacy policy · Terms of service, "©2026 Vespera 940", tagline "Crafted for people with overflowing bookmark folders")

Urutan relatif kartu fitur vs visual simulasi TIDAK tercatat persis di Fase 0 — penempatan di atas mengikuti urutan tercantum (lihat section 12).

Privacy (/privacy):
1. H1 "Privacy Policy" + "Last updated: August 7, 2026"
2. Paragraf pertama (verbatim, lihat 7.6)
3. Isi legal selebihnya — TIDAK tercatat; diberi penanda, tidak dikarang
4. Footer (sama seperti homepage)

Terms (/terms):
1. H1 "Terms of Service" + "Last updated: August 7, 2026"
2. Paragraf pertama (verbatim, lihat 7.7)
3. Harga ($7/month atau $49/year, Stripe) — dinyatakan di Terms (lihat 7.7)
4. Isi legal selebihnya — TIDAK tercatat; diberi penanda, tidak dikarang
5. Footer (sama seperti homepage)

CATATAN: urutan section homepage menurut catatan Tole BERBEDA (hero → "5 bookmarks worth revisiting" → penjelasan → CTA kedua → footer). Konflik ini dicatat di section 12; build mengikuti Fase 0.

## 7. PER SECTION
### 7.1 Hero (homepage)
- H1 (verbatim, per Fase 0): "Your bookmarks, finally revisited."
- Subhead (verbatim, per Fase 0): "Vespera 940 backs up your X bookmarks and brings them back when you'll actually read them."
- Tombol (verbatim, per Fase 0): "Install Vespera 940 (free)" dan "Install the Chrome extension". Kedua tombol mengarah ke Chrome Web Store (URL listing persis tidak tercatat — lihat section 12).
- KONFLIK: catatan Tole mencatat hero yang berbeda — judul "Vespera 940 | Revisit your saved tweets" dan copy "Bet you have hundreds of saved tweets. Use Vespera 940 to actually revisit them. A tiny browser extension that emails you the tweets you meant to come back to, but never did." dengan tombol "Download Chrome Extension". Build mengikuti Fase 0. Lihat section 12.
- Tidak ada: badge, label kecil di atas H1, statistik, atau tombol lain di hero.

### 7.2 Kartu fitur (homepage, 4 kartu)
- Kartu 1 — judul (verbatim): "Read them later — for real". Isi (verbatim): "Save posts from X in one click. Every day, get a few back in your inbox. No algorithms, no feeds, no doomscrolling."
- Kartu 2 — judul (verbatim): "Sync that just works". Isi (terpotong seperti tercatat, JANGAN dilengkapi): "Vespera 940 quietly syncs new bookmarks from your X account…"
- Kartu 3 — judul (verbatim): "Never forget a link again". Isi (terpotong seperti tercatat, JANGAN dilengkapi): "Every bookmark stays in your searchable archive…"
- Kartu 4 — judul (verbatim): "Stay private". Isi (terpotong seperti tercatat, JANGAN dilengkapi): "Your bookmarks are yours…"
- Penomoran/eyebrow/chip pada kartu: tidak tercatat.
- Catatan Tole mengklaim "no feature grid" di homepage — KONFLIK dengan Fase 0 yang mencatat 4 kartu fitur. Build mengikuti Fase 0. Lihat section 12.

### 7.3 Visual simulasi (homepage)
- Kartu UI simulasi bookmark-X kecil, dengan tombol (verbatim): "Remind me Tomorrow".
- Gambar screenshot email (screenshot email harian yang dikirim Vespera 940).
- Isi persis di dalam kartu simulasi bookmark dan screenshot email (teks postingan, pengirim, tanggal) TIDAK tercatat di kedua sumber — lihat section 12; replika memakai stand-in generik yang diberi penanda.
- KONFLIK: catatan Tole mencatat imagery berupa foto-foto kecil balon (bbaalloonn.jpg dan tiga varian bernomor) dan sebuah gambar "save" sebagai ilustrasi ringan, dan mengklaim "no screenshot, no sample email". Fase 0 mencatat kartu UI simulasi bookmark-X dan gambar screenshot email, dan tidak menyebut foto balon. Build mengikuti Fase 0. Lihat section 12.
- Tidak ada video, audio, peta, atau 3D.

### 7.4 Footer (semua halaman)
- Satu baris inline (tanpa kolom), tautan dalam urutan ini: Chrome Web Store · Contact · Privacy policy · Terms of service.
- Baris copyright (verbatim): "©2026 Vespera 940".
- Tagline (verbatim): "Crafted for people with overflowing bookmark folders".
- Catatan Tole mencatat footer tanpa tautan Chrome Web Store ("Contact", "Privacy policy", "Terms of service" saja) dan menulis tagline + copyright dalam satu baris: "Crafted for people with overflowing bookmark folders ©2026 Vespera 940". Build mengikuti Fase 0 (tautan Chrome Web Store ikut ditampilkan).
- Kontak: hello@vespera940.example. Alamat operator: Becomes Tech, LLC, 1111b South Governors Avenue, Dover, DE 19904, United States.

### 7.5 Halaman anak — umum
- Privacy dan Terms adalah halaman teks legal. Tidak ada nav atas di halaman legal (seperti homepage).
- Footer halaman legal sama dengan footer homepage (lihat 7.4).

### 7.6 Privacy (/privacy)
- H1 (verbatim): "Privacy Policy"
- Baris tanggal (verbatim): "Last updated: August 7, 2026"
- Paragraf pertama (verbatim): "This Privacy Policy describes how Becomes Tech, LLC ("Vespera 940", "we", "us", "our") collects, uses, and shares information when you use our browser extension, website, and related services (collectively, the "Service")."
- Isi legal selebihnya TIDAK tercatat di kedua sumber — diberi penanda di replika, JANGAN dikarang.

### 7.7 Terms (/terms)
- H1 (verbatim): "Terms of Service"
- Baris tanggal (verbatim): "Last updated: August 7, 2026"
- Paragraf pertama (verbatim): "These Terms of Service ("Terms") are a binding agreement between you and Becomes Tech, LLC ("Vespera 940", "we", "us", "our"), a Delaware limited liability company. They govern your use of the Vespera 940 browser extension, website, and related services (collectively, the "Service")."
- Harga (dinyatakan di Terms, per Fase 0): $7/month atau $49/year (Stripe). Kata-kata persis klausul harga TIDAK tercatat — lihat section 12; di replika harga dicatat sebagai fakta yang dinyatakan di Terms dengan penanda bahwa redaksi persisnya tidak tercatat.
- KONFLIK HARGA: metadata fetch Tole mencatat harga "$4.08 to $7" tanpa penjelasan di copy halaman. Build mengikuti Fase 0 ($7/month atau $49/year, Stripe). Lihat section 12.
- Isi legal selebihnya TIDAK tercatat di kedua sumber — diberi penanda di replika, JANGAN dikarang.

## 8. KOMPONEN & INTERAKSI
- Dua tombol install di hero — tautan ke Chrome Web Store (URL listing persis tidak tercatat).
- Empat kartu fitur — tampilan statis; tidak ada perilaku accordion/tab yang tercatat.
- Kartu UI simulasi bookmark-X dengan tombol "Remind me Tomorrow" — tombol ini bagian dari visual simulasi; perilaku kliknya TIDAK tercatat (tidak diklik saat observasi). Di replika tombol ditampilkan sebagai elemen statis, bukan aksi yang berfungsi.
- Gambar screenshot email — gambar statis.
- Tautan footer — navigasi antar-halaman (Privacy, Terms) berfungsi di replika; tautan Chrome Web Store dan Contact mengarah keluar (URL persis tidak tercatat — lihat section 12).
- Login lewat "Sign-in with X" (gerbang akun) — tidak dipakai saat observasi; halaman login TIDAK dibangun.
- Animasi: catatan Tole (generation prompt format lama) mensyaratkan animasi kata-per-kata pada kalimat hero, foto balon yang melayang perlahan, dan fade-in saat scroll. Itu instruksi format audit lama, BUKAN perilaku yang teramati di situs live — Fase 0 tidak mencatat animasi apa pun, dan kalimat hero yang dianimasikan menurut Tole ("5 bookmarks worth revisiting", kata "now" yang menggantung) adalah fragmen dari kalimat animasi yang tidak terverifikasi sebagai teks final. Aturan Moy: jangan bekukan animasi transien dan jangan menambah animasi yang tidak teramati. Replika menampilkan teks keadaan akhir saja, tanpa animasi kata-per-kata, tanpa balon melayang, tanpa fade-in scroll. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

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

- State komponen (kosong/loading/error/hover/aktif): tidak tercatat di kedua sumber.
- Tidak ada form, kolom pencarian, filter/sort, pagination, "load more", atau infinite scroll yang tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs publik.
- Satu-satunya alur: klik tombol install → Chrome Web Store (tidak dimasuki saat observasi); klik tautan footer → Privacy / Terms; login "Sign-in with X" → gerbang akun (tidak dimasuki).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text/DOM fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole §5: "Not verified. Only one desktop-size text/DOM fetch was performed" — sama sekali tidak ada viewport mobile/tablet yang diperiksa.

## 11. YANG TIDAK ADA
- Tidak ada nav atas / menu navigasi (terkonfirmasi kedua sumber).
- Tidak ada testimonial/quote di homepage (terkonfirmasi Fase 0; catatan Tole juga mencatat tidak ada testimonial).
- Tidak ada video, audio, peta, penampil 3D, atau embed di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di situs publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada halaman login yang dibangun — login "Sign-in with X" hanya gerbang akun.
- Tidak ada tabel harga / pricing section di homepage — harga hanya dinyatakan di Terms.
- Catatan format lama Tole merekomendasikan MENAMBAH mockup sample-email statis dan baris harga di dekat tombol download sebagai "fix" audit — itu rekomendasi audit, BUKAN situs asli. Aturan Moy melarang menambah elemen: replika TIDAK menambahkan baris harga di homepage dan TIDAK menambahkan mockup sample-email di luar visual simulasi yang sudah tercatat di Fase 0. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HERO: Tole (text/DOM fetch, 22 Nov 2026) mencatat H1 "Vespera 940 | Revisit your saved tweets" + copy "Bet you have hundreds of saved tweets. Use Vespera 940 to actually revisit them. A tiny browser extension that emails you the tweets you meant to come back to, but never did." + tombol "Download Chrome Extension". Fase 0 (browser live, 22 Nov 2026, 21:20–21:27 WIB) mencatat H1 "Your bookmarks, finally revisited." + subhead "Vespera 940 backs up your X bookmarks and brings them back when you'll actually read them." + tombol "Install Vespera 940 (free)" dan "Install the Chrome extension". Build mengikuti Fase 0. Kemungkinan situs berubah antara kedua pengamatan, atau salah satu sumber menangkap keadaan animasi/transien. Perlu cek ulang live.
- KONFLIK STRUKTUR HOMEPAGE: Tole mencatat hero → baris "5 bookmarks worth revisiting" → penjelasan "Vespera 940 — A few things you saved and meant to come back to. now" + paragraf panjang ("Vespera 940 turns your dusty pile of saved tweets into a calm, daily email you'll actually read. Instead of doom-scrolling to "catch up," you get a handful of past gems — snackable, timed, in your inbox. No dashboards, no complicated filters — one click to sync bookmarks, one email at a time to revisit them. Your personal assistant that helps you catch up, Vespera 940.") → CTA kedua "Download the extension" + "Available on the Chrome Web Store." Fase 0 tidak mencatat baris maupun paragraf itu, dan mencatat 4 kartu fitur + visual simulasi yang tidak ada di catatan Tole. Tole sendiri mencatat baris "5 bookmarks worth revisiting" dan kata "now" yang menggantung "read as fragments of an animated sentence". Build mengikuti Fase 0; teks Tole-only TIDAK dibangun (kecuali dicatat di sini).
- KONFLIK GAMBAR: Tole mencatat foto-foto kecil balon (bbaalloonn.jpg + tiga varian bernomor) dan gambar "save" sebagai ilustrasi, dan mengklaim "no screenshot, no sample email". Fase 0 mencatat kartu UI simulasi bookmark-X kecil (tombol "Remind me Tomorrow") dan gambar screenshot email, tanpa menyebut foto balon. Build mengikuti Fase 0; foto balon TIDAK dibangun. Perlu cek ulang live untuk memastikan imagery mana yang benar.
- KONFLIK KARTU FITUR: Tole mengklaim "no feature grid" di homepage; Fase 0 mencatat 4 kartu fitur. Build mengikuti Fase 0.
- KONFLIK HARGA: metadata fetch Tole mencatat "$4.08 to $7" tanpa penjelasan di copy halaman; Fase 0 mencatat harga dinyatakan di Terms: $7/month atau $49/year (Stripe). Build mengikuti Fase 0. Redaksi persis klausul harga di Terms TIDAK tercatat.
- Teks kartu fitur 2–4 TERPOTONG seperti tercatat di Fase 0 ("Vespera 940 quietly syncs new bookmarks from your X account…", "Every bookmark stays in your searchable archive…", "Your bookmarks are yours…") — kelengkapan teks TIDAK tercatat; JANGAN dilengkapi dengan karangan. Di replika ditampilkan apa adanya dengan penanda terpotong.
- Isi di dalam kartu UI simulasi bookmark-X (teks postingan, pengirim, tanggal) dan di dalam screenshot email TIDAK tercatat di kedua sumber — replika memakai stand-in generik yang diberi penanda.
- Urutan relatif kartu fitur vs visual simulasi TIDAK tercatat persis — penempatan di spesifikasi ini mengikuti urutan tercantum Fase 0.
- Lokasi persis tautan/masuk "Sign-in with X" di halaman TIDAK tercatat — halaman login tidak dibangun.
- URL persis listing Chrome Web Store TIDAK tercatat — tautan install di replika memakai penanda, bukan URL karangan.
- URL/tujuan persis tautan footer "Contact" TIDAK tercatat — di replika diarahkan ke hello@vespera940.example (email operator yang tercatat) dan dicatat sebagai pendekatan.
- Isi legal Privacy dan Terms selain paragraf pertama TIDAK tercatat di kedua sumber — diberi penanda di replika, tidak dikarang.
- Judul halaman (title tag) TIDAK tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Perilaku header saat scroll: tidak ada nav, tidak relevan.
- Semua nilai hex: tidak ada yang dipublikasikan; nilai di section 3 adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
- Nama font: tidak ada yang dipublikasikan; jangan karang nama font.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login ("Sign-in with X"): isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: foto balon dan screenshot email asli tidak bisa disalin mentah — replika memakai stand-in yang dibangun ulang dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Entri galeri One Page Love: tidak terverifikasi (fetch mengembalikan konten Carrd Templates yang tidak terkait) — tanggal galeri, kategori, typeface, dan style tetap tidak terverifikasi.

- REVISI 23 NOV (Fase 2 batch 11, observasi live 23 Nov 2026): headline live adalah copy versi Tole — "Bet you have hundreds of [bookmark] saved tweets. Use Vespera 940 to actually [brain] revisit them." — BUKAN H1 Fase 0 "Your bookmarks, finally revisited."; live juga teramati notifikasi mail yang muncul (~1 menit setelah load, pemicu delay vs scroll tidak terisolasi), dialog "Inbox" yang terbuka saat notifikasi diklik dan tertutup saat ✕ diklik (notifikasi tetap terlihat), tombol "Revisit balloon" (emoji otak) yang tidak menunjukkan perubahan terlihat, dan satu foto preview landscape tinggi berkabut/hijau yang statis. Page live digambarkan "sangat pendek: hero, preview, satu CTA download, footer". Ini BERTENTANGAN dengan struktur Fase 0 (4 kartu fitur + kartu simulasi bookmark-X + screenshot email) yang diikuti build saat ini — build perlu diperbaiki (lihat laporan beda, Revisi 23 Nov). Identitas situs TERKONFIRMASI live sebagai ekstensi Chrome yang meng-email tweet/bookmark yang disimpan ("A tiny browser extension that emails you the tweets you meant to come back to") — BUKAN aplikasi kalender/scheduling; tidak ada koreksi identitas yang diperlukan di dokumen ini karena kedua file sudah menyebut ekstensi Chrome sejak awal (koreksi batch 11 ditujukan pada deskripsi singkat di brief, bukan pada dokumen ini).
