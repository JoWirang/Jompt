# SPESIFIKASI REPLIKA — MetricFlow West (Mobbin screen)
# URL layar (Mobbin): https://metricflowwest.example
# Live site brand: https://metricflowwest.example (BUKAN target — target adalah layar aplikasi yang dikurasi Mobbin)
# JENIS SITUS: SaaS / web app — halaman "MetricFlow West" di dalam aplikasi web MetricFlow West (platform pembelajaran / knowledge AI)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch + search snippets; live site tidak bisa di-fetch).
# Fase 0: 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin batch 2, layar no. 9 MetricFlow West).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan MetricFlow West, dan TIDAK ADA yang
# terverifikasi dari stylesheet. Semua hex di bawah ini adalah PERKIRAAN VISUAL dari capture
# Fase 0, ditandai di tiap tempat muncul. Tidak ada hex "third-party reported" yang dipakai.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/19-sana/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch2-2026-11-22.md (Fase 0, bagian 9 MetricFlow West).
# PENTING — KONFLIK SUMBER (lihat section 12): catatan Tole menggambarkan homepage marketing
# metricflowwest.example (hero, pricing Core $13, FAQ, Workday) dan layar in-app "Deleting & Removing".
# Capture visual Fase 0 menunjukkan layar yang sebenarnya adalah MetricFlow West "MetricFlow West" di dalam
# aplikasi MetricFlow West. Spesifikasi dan build ini mengikuti FASE 0 (capture visual) — konten marketing
# Tole (hero, pricing, FAQ, dialog delete) BUKAN bagian layar ini dan TIDAK dibangun.
# Chrome umum Mobbin (nav atas "MCP / Customers / Pricing / Log in / Join for free", breadcrumb
# "Explore › Sites › Screens", tombol "Save" / "Copy", pil mengambang "See similar") BUKAN
# bagian layar itu sendiri — jangan dibangun.

---

## 1. IDENTITAS
- Nama situs / produk: MetricFlow West (platform pembelajaran / knowledge AI — "MetricFlow West Learn": LMS + LXP + authoring tool + virtual classroom dalam satu platform AI-native). Pembuat: MetricFlow West Labs AB, Stockholm, Swedia; kini bagian dari Workday (per catatan Tole, dari search snippets).
- URL layar yang ditiru: https://metricflowwest.example (layar aplikasi MetricFlow West yang dikurasi Mobbin).
- Live site brand: https://metricflowwest.example — BUKAN target replika ini.
- JENIS SITUS: SaaS / web app (dashboard) — satu layar aplikasi: MetricFlow West "MetricFlow West" untuk memulai pengalaman belajar dari template siap pakai.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:24 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch (live site metricflowwest.example TIDAK bisa di-fetch 22 Nov 2026 — "page had no extractable content"; metricflowwest.example rate-limited HTTP 429) ditambah search snippets metricflowwest.example; Fase 0 dari pembukaan capture Mobbin di browser.

## 2. PETA SITUS
- Arsitektur: layar ini adalah SATU LAYAR di dalam aplikasi web MetricFlow West yang membutuhkan login (aplikasi di balik login; isi di balik login tidak dimasuki). Pada pass ini yang dibangun: SATU layar "MetricFlow West" saja.
- Navigasi aplikasi yang terlihat di layar ini (label saja — URL tiap item tidak tercatat):
  - Top bar: logo "MetricFlow West", "Home", "My learning", "Library", "MetricFlow West" (aktif), "People"; sisi kanan: field pencarian "Search", tombol hitam "+ Create", avatar "Jane".
  - Sidebar kiri: nama workspace "Jane's" (terpotong — sisanya tidak tampil), "Home", "My learning", "Library", "MetricFlow West", "People", "Settings".
- Halaman lain aplikasi (Home, My learning, Library, People, Settings): isi TIDAK tercatat — tidak dibangun pada pass ini; tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman di balik login: seluruh aplikasi MetricFlow West ada di balik login (login di https://metricflowwest.example per catatan Tole) — hanya layar "MetricFlow West" yang teramati dari capture Mobbin yang dibangun.
- Sifat konten: konten aplikasi STATIS seperti yang teramati di capture (MetricFlow West template, filter tab, pencarian). Tidak ada live data (harga, stok, feed) di layar ini. Tidak ada video, audio, peta, atau embed 3D di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (latar putih) — tidak ditemukan toggle gelap/terang di layar ini.

## 3. PALET WARNA (SEMUA hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0 — bukan nilai stylesheet)
- Canvas / latar halaman: putih — perkiraan visual #FFFFFF.
- Teks utama: hitam / near-black — perkiraan visual #111111.
- Teks sekunder / label abu: abu sedang — perkiraan visual #6B7280.
- Garis pemisah / border: abu sangat terang — perkiraan visual #E5E7EB.
- Tombol utama "+ Create": hitam — perkiraan visual #111111 dengan teks putih.
- Kartu template 1: biru pucat — perkiraan visual #DCE8F7 (kartu besar, sebagian besar kosong, wordmark "MetricFlow West AI" besar).
- Kartu template 2: lilac pucat — perkiraan visual #E9E2F7 (kartu besar, sebagian besar kosong, wordmark "MetricFlow West AI" besar).
- Badge "AI": kecil, di dalam kartu — warna latar badge tidak terverifikasi rinci; perkiraan visual: latar putih/transparan dengan teks gelap (lihat section 12).
- Tab aktif "All": teks gelap dengan penanda aktif (garis bawah atau latar pil) — bentuk penanda persis tidak terverifikasi rinci (lihat section 12).
- Tidak ada warna aksen saturasi lain yang teramati di layar ini. Tidak ada gradien yang teramati.
- Tidak ada warna lain yang ditambahkan — tidak ada hex yang berasal dari analisis pihak ketiga di spesifikasi ini (catatan Tole eksplisit: "no hex codes or font names are published by MetricFlow West itself").

## 4. TIPOGRAFI
- Satu keluarga sans-serif geometris yang bersih di seluruh layar (nama font TIDAK dipublikasikan MetricFlow West dan TIDAK terverifikasi — jangan karang nama font).
- Heading utama "MetricFlow West": besar, tebal sedang (medium/bold teramati — berat persis tidak terverifikasi; jangan dibuat extra-bold).
- Subheading: ukuran body, abu, satu baris.
- Wordmark "MetricFlow West AI" di dalam kartu: sangat besar, tebal, memenuhi sebagian besar kartu — elemen visual dominan tiap kartu.
- Label tab filter dan label sidebar: ukuran body kecil–sedang, regular; item aktif ("MetricFlow West") ditandai (tebal/penanda — bentuk persis tidak terverifikasi rinci, lihat section 12).
- Label kecil "AI" (badge) di kartu: kecil.
- Radius sudut: kartu template membulat sedang; field pencarian dan tombol membulat kecil–sedang (nilai persis tidak terverifikasi). Bayangan: kartu tampak datar tanpa bayangan kuat yang teramati. Divider: garis abu tipis.

## 5. LAYOUT UMUM
- Shell aplikasi web desktop, landscape: top bar di atas (logo + nav tengah + pencarian/tombol/avatar kanan), sidebar kiri di bawah top bar, konten utama di kanan sidebar.
- Konten utama: heading "MetricFlow West" + subheading di atas, baris tab filter di bawahnya, baris pencarian "Search MetricFlow West", lalu dua kartu template besar berdampingan (dua kolom, lebar kurang-lebih sama).
- Kartu template: besar, sebagian besar KOSONG — hanya wordmark "MetricFlow West AI" besar, badge kecil "AI", dan satu baris tagline yang sebagian terbaca. Tanpa imagery lain.
- Latar putih, teks hitam, whitespace lega, sans-serif minimal.
- Lebar maksimum / padding sisi persis: tidak tercatat — replika memakai proporsi yang paling dekat dengan capture (top bar setinggi ~56–64 px, sidebar ~240 px, konten dengan padding lega).

## 6. URUTAN SECTION PER HALAMAN
Layar "MetricFlow West" (atas ke bawah):
1. Top bar aplikasi (logo "MetricFlow West", nav: Home / My learning / Library / MetricFlow West (aktif) / People; kanan: field "Search", tombol "+ Create", avatar "Jane")
2. Sidebar kiri (nama workspace "Jane's" (terpotong), Home, My learning, Library, MetricFlow West, People, Settings)
3. Heading utama "MetricFlow West" + subheading "Start from a template to create learning experiences in minutes."
4. Baris tab filter: All (aktif), Onboarding, Compliance, Sales & Business development (terpotong), Technology & Engineering (terpotong), Leadership, Product
5. Baris pencarian "Search MetricFlow West"
6. Dua kartu template besar berdampingan:
   - Kartu 1 (biru pucat): "MetricFlow West AI" + badge "AI" + "Generate a course from a document"
   - Kartu 2 (lilac pucat): "MetricFlow West AI" + badge "AI" + "Generate a course from a prompt"
7. (Apa pun di bawah kedua kartu: tidak ditampilkan di capture — lihat section 12.)

## 7. PER SECTION
### 7.1 Top bar aplikasi
- Kiri: logo "MetricFlow West" (wordmark teks).
- Tengah: tautan nav — "Home", "My learning", "Library", "MetricFlow West" (aktif), "People".
- Kanan: field pencarian dengan placeholder "Search", tombol hitam "+ Create", avatar "Jane" (lingkaran kecil; apakah berisi foto atau inisial TIDAK terverifikasi — lihat section 12).
- Tidak ada: jam live, ikon keranjang, pengalih bahasa, toggle gelap/terang.

### 7.2 Sidebar kiri
- Atas: nama workspace "Jane's" — HANYA itu yang tampil; sisanya tidak ditampilkan (terpotong). Tulis "Jane's" apa adanya dengan penanda.
- Menu (atas ke bawah): "Home", "My learning", "Library", "MetricFlow West", "People", "Settings".
- Item aktif: "MetricFlow West" (halaman yang sedang dibuka).
- Bawah sidebar terpotong di tepi capture — apa pun di bawah "Settings" tidak ditampilkan.

### 7.3 Heading utama
- Heading (verbatim): "MetricFlow West"
- Subheading (verbatim): "Start from a template to create learning experiences in minutes."

### 7.4 Baris tab filter
- Tab (verbatim, urutan seperti teramati): "All" (aktif), "Onboarding", "Compliance", "Sales & Business development", "Technology & Engineering", "Leadership", "Product".
- Dua label terpotong dengan elipsis di capture — tulis apa adanya dengan elipsis:
  - "Sales & Business devel…"
  - "Technology & Engineer…"
- Perilaku tab saat diklik (apakah memfilter kartu?) TIDAK terverifikasi dari capture statis — lihat section 8 dan 12.

### 7.5 Baris pencarian
- Field pencarian dengan placeholder (verbatim): "Search MetricFlow West"
- Hasil pencarian / perilaku saat mengetik TIDAK terverifikasi — lihat section 12.

### 7.6 Kartu template 1 (biru pucat)
- Latar: biru pucat — perkiraan visual #DCE8F7.
- Wordmark besar (verbatim): "MetricFlow West AI"
- Badge kecil (verbatim): "AI"
- Tagline (verbatim, sebagian terbaca): "Generate a course from a document"
- Kartu sebagian besar KOSONG — deskripsi/tombol lengkapnya (bila ada) tidak terlihat atau terpotong di tepi bawah capture. JANGAN diisi dengan konten karangan — di replika diberi penanda.
- Tanpa imagery lain.

### 7.7 Kartu template 2 (lilac pucat)
- Latar: lilac pucat — perkiraan visual #E9E2F7.
- Wordmark besar (verbatim): "MetricFlow West AI"
- Badge kecil (verbatim): "AI"
- Tagline (verbatim, sebagian terbaca): "Generate a course from a prompt"
- Kartu sebagian besar KOSONG — deskripsi/tombol lengkapnya (bila ada) tidak terlihat atau terpotong di tepi bawah capture. JANGAN diisi dengan konten karangan — di replika diberi penanda.
- Tanpa imagery lain.

### 7.8 Area di bawah kedua kartu
- TIDAK DITAMPILKAN di capture — apa pun di bawah kedua kartu (kartu template lain? footer aplikasi? pagination?) tidak tercatat. Jangan dikarang — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Top bar nav: tautan teks; "MetricFlow West" aktif di top bar dan di sidebar.
- Tombol "+ Create": tombol hitam di kanan atas top bar. Tujuan/aksi saat diklik TIDAK terverifikasi — jangan dibangun sebagai alur (tidak ada modal/form yang dibangun).
- Field pencarian top bar ("Search") dan field "Search MetricFlow West": input teks; perilaku pencarian TIDAK terverifikasi dari capture statis.
- Tab filter: "All" aktif; perilaku klik (filter kartu) TIDAK terverifikasi — di replika tab ditampilkan sebagai tampilan statis dengan "All" aktif; TIDAK dibangun interaksi filter yang berfungsi karena tidak teramati.
- Kartu template: kartu besar statis seperti yang teramati; apakah kartu bisa diklik / ada tombol di dalamnya TIDAK terverifikasi (bagian bawah kartu terpotong) — jangan tambah tombol/CTA di dalam kartu.
- Badge "AI": penanda kecil di dalam kartu.
- Avatar "Jane": lingkaran kecil di kanan atas top bar.
- Animasi: tidak ada animasi yang teramati dari capture statis (gambar diam). Jangan tambah animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Italic "truly" menganimasi masuk | load | Kata miring "truly" di headline menganimasi masuk dengan penekanan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Capability blocks fade-in | scroll | Blok kapabilitas muncul dengan fade saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Pricing cards lift | hover | Kartu pricing terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | FAQ accordion expand/collapse + aria-expanded | klik | Accordion FAQ mengembang/mengempis dengan animasi tinggi | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Video facade swap ke player | klik | Fasad video bertukar ke player saat diklik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Delete-confirmation dialog scale/fade + focus trap | klik | Dialog konfirmasi hapus membuka dengan scale/fade dan menjebak fokus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat. Kartu template yang sebagian besar kosong adalah keadaan layar seperti yang teramati — BUKAN empty state yang diasumsikan.
- Pil mengambang "See similar" Mobbin menutupi bagian tengah-bawah setiap gambar layar di capture — itu CHROME MOBBIN, bukan bagian layar MetricFlow West; teks yang tertutup pil itu ditandai tidak terlihat dan TIDAK dibangun.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Satu-satunya alur: navigasi — klik tautan nav/sidebar → halaman aplikasi terkait (isi halaman lain tidak tercatat, tidak dibangun); klik "+ Create" → tujuan tidak terverifikasi.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP landscape (capture Mobbin, jendela browser lebar, tanpa frame ponsel).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar saja (kartu menumpuk di viewport sempit) dan menandainya sebagai asumsi, bukan hasil observasi (lihat laporan verifikasi).

## 11. YANG TIDAK ADA
- TIDAK ADA konten homepage marketing MetricFlow West di layar ini: tidak ada hero "The first *truly* AI-native learning platform", tidak ada section "AI at the core. Not just an assistant.", tidak ada kapabilitas platform, tidak ada pricing ("Core — $13 per license, minimum 300 licenses" / "Enterprise — Custom pricing"), tidak ada FAQ, tidak ada trust line Workday. Semua itu ada di catatan Tole (dari search snippets homepage) tetapi BUKAN bagian layar "MetricFlow West" yang ditiru — replika TIDAK membangunnya.
- TIDAK ADA dialog konfirmasi delete/remove di layar ini, meskipun Mobbin memberi tag "Deleting & Removing" dan generation prompt Tole merekomendasikan membangun dialog delete standar. Tag Mobbin tidak cocok dengan isi visual capture (MetricFlow West) — replika mengikuti visual capture, bukan tag, dan TIDAK membangun dialog delete.
- TIDAK ADA tombol CTA / deskripsi lengkap di dalam kedua kartu template (tidak terlihat / terpotong) — jangan ditambahkan.
- TIDAK ADA chrome Mobbin di replika: tidak ada nav atas Mobbin ("MCP / Customers / Pricing / Log in / Join for free"), tidak ada breadcrumb "Explore › Sites › Screens", tidak ada tombol "Save" / "Copy", tidak ada pil "See similar".
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di layar ini.
- TIDAK ADA pengalih bahasa; tidak ada toggle gelap/terang; tidak ada form, keranjang, checkout, popup, modal, banner cookie, atau newsletter di layar ini.
- TIDAK ADA footer aplikasi yang teramati (bawah capture terpotong).
- Halaman aplikasi lain (Home, My learning, Library, People, Settings) tidak dibangun — hanya dicatat sebagai batasan.
- Catatan format lama Tole (generation prompt-nya) merekomendasikan MENAMBAH trust line "Now part of Workday" di dekat hero, menambah path tim kecil / CTA demo, dan membangun dialog delete — itu instruksi format audit lama dan rekomendasi perbaikan, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi tersebut. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole menggambarkan homepage marketing metricflowwest.example (hero, "AI at the core", kapabilitas, pricing Core $13/min 300 licenses, FAQ Workday) dan layar in-app "Deleting & Removing" (tag Mobbin). Capture visual Fase 0 (22 Nov 2026, 21:20–21:24 WIB) menunjukkan layar yang sebenarnya adalah MetricFlow West "MetricFlow West" di dalam aplikasi MetricFlow West. Build mengikuti FASE 0 (capture visual). Kemungkinan penyebab: Tole tidak pernah melihat isi visual layar Mobbin — halaman detail Mobbin "carries no screen copy beyond its tags" (per catatan Tole sendiri) — sehingga auditnya dibangun dari search snippets homepage, bukan dari layar yang dikurasi. Perlu cek ulang live bila layar ini dibuka lagi.
- Isi kedua kartu template di bawah tagline: deskripsi/tombol lengkapnya (bila ada) tidak terlihat atau terpotong di tepi bawah capture — JANGAN dikarang. Di replika diberi penanda.
- Apa pun di bawah kedua kartu (kartu template lain, footer, pagination): tidak ditampilkan di capture.
- Label filter "Sales & Business development" dan "Technology & Engineering": terpotong dengan elipsis di capture ("Sales & Business devel…", "Technology & Engineer…") — teks lengkapnya diasumsikan dari konteks tetapi TIDAK terverifikasi terbaca penuh; penanda elipsis dipertahankan.
- Nama workspace sidebar: hanya "Jane's" yang tampil; sisanya tidak ditampilkan.
- Avatar "Jane" di top bar: apakah berisi foto, inisial, atau hanya nama — tidak terverifikasi rinci; replika memakai lingkaran dengan inisial "J" sebagai pendekatan dan menandainya.
- Bentuk penanda aktif tab "All" (garis bawah vs latar pil) dan item sidebar aktif "MetricFlow West" (tebal vs latar sorot): tidak terverifikasi rinci — replika memakai penanda yang paling umum (teks tebal + garis bawah untuk tab; latar sorot untuk sidebar) dan menandainya sebagai pendekatan.
- Warna latar badge "AI" di dalam kartu: tidak terverifikasi rinci.
- Perilaku tab filter saat diklik, perilaku kedua field pencarian, dan aksi tombol "+ Create": tidak terverifikasi dari capture statis.
- Apakah kartu template bisa diklik dan apa yang terjadi saat diklik: tidak terverifikasi (bawah kartu terpotong).
- Teks yang tertutup pil mengambang "See similar" Mobbin di tengah-bawah capture: ditandai tidak terlihat, jangan dikarang.
- Semua nilai hex: PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet. Tidak ada hex atau nama font yang dipublikasikan MetricFlow West.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Perilaku header/sidebar saat scroll (fixed? menyusut?): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login: aplikasi MetricFlow West di balik login — isi halaman lain (Home, My learning, Library, People, Settings) tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: layar ini tidak memakai foto — hanya wordmark teks dan kartu berwarna — jadi tidak ada pengganti foto yang diperlukan; kartu biru pucat/lilac dibangun ulang sebagai blok warna (perkiraan visual) dan dicatat di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs situs asli) TIDAK dilakukan pada pass ini — lihat laporan verifikasi.
