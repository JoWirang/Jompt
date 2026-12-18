# SPESIFIKASI REPLIKA — Klara Holm 81
# URL: https://klaraholm81.example
# JENIS SITUS: Company profile / portfolio agensi (brand identity, web design)
# Tanggal observasi: 22 Nov 2026 (live, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: siteinspire-research-2026-11-22.md §2 (observasi live 22 Nov 2026) dan
# siteinspire-fase-0-batch1-2026-11-22.md bagian 02 (Fase 0, 22 Nov 2026 19:31–19:47 WIB).
# Tidak ada hex atau nama font yang dipublikasikan di sumber mana pun — jangan karang.

---

## 1. IDENTITAS
- Nama situs: Klara Holm 81
- URL: https://klaraholm81.example
- JENIS SITUS: Company profile / portfolio agensi (brand identity, web design). Bukan toko, bukan blog, bukan SaaS, bukan dashboard.
- SiteInspire: published 17 November 2026. Categories: Black & White; Minimal; Marketing & Branding; Web & Interactive Design; Agencies & Consultancies. Credits: Klara Holm — Branding & Identity, UX Design, Development. Tidak ada award yang ditampilkan.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://klaraholm81.example
- Halaman 2: About — https://klaraholm81.example — dicapai dari menu atas "About" dan dari footer.
- Halaman 3: Work — https://klaraholm81.example — dicapai dari menu atas "Work" dan dari footer.
- Halaman 4: Inquire — https://klaraholm81.example — dicapai dari menu atas "Inquire" dan dari footer; halaman formulir kontak (menurut Fase 0).
- Halaman 5 (dan seterusnya): Case study — /work/<slug>, mis. https://klaraholm81.example — dicapai dari kartu proyek di carousel Work (tautan "Case Study") dan dari halaman Work.
- Hierarki: Home → Work → Case study; Home → About; Home → Inquire (saudara). Footer mengulang About / Work / Inquire plus tautan sosial.
- Urutan replikasi: Home, lalu Work, lalu satu case study (Forkful).
- Sifat konten: STATIS (konten portfolio: gambar, kartu case-study). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed yang teramati. Bahasa Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang. Tema terang.
- Live rendering: render penuh; motif mata hero dan gambar work termuat setelah jeda singkat.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: ivory / warm cream (perkiraan visual — tidak ada hex yang dipublikasikan).
- Teks utama: near-black (perkiraan visual).
- Kerangka: STRICTLY BLACK-AND-WHITE — latar ivory/cream + teks near-black; tidak ada warna aksen lain pada kerangka halaman.
- Warna SATU-SATUNYA berasal dari gambar proyek: deep navy, olive green, peach, garis red-and-white, fotografi floral (perkiraan visual dari deskripsi warna; pemetaan warna ke proyek individual TIDAK tercatat — lihat §12).
- Tidak ada hex yang dipublikasikan di sumber mana pun. Semua hex di replika adalah perkiraan visual dari deskripsi warna di atas — jangan klaim sebagai nilai stylesheet.

## 4. TIPOGRAFI
- Tiga gaya huruf (nama font TIDAK dipublikasikan — jangan karang nama font):
  1. Sans-serif geometris wide-tracked (huruf kapital, spasi antar-huruf lebar) — untuk wordmark "Klara Holm 81" dan navigasi. Berat: tidak tercatat secara pasti; tampil sebagai sans polos (lihat §12).
  2. Serif besar, lembut — untuk hero statement. Rata tengah.
  3. Sans kecil polos — untuk label proyek.
- Tidak ada nama font yang dipublikasikan — pakai sans geometris wide-tracked + serif lembut yang mirip.
- Radius sudut: tidak tercatat (lihat §12). Bayangan: tidak tercatat. Garis pemisah: tidak tercatat secara spesifik.

## 5. LAYOUT UMUM
- Halaman homepage: bidang cream kosong yang besar di hero; carousel Work bleed di kedua tepi (kartu keluar dari tepi kiri dan kanan viewport).
- Header: satu baris — wordmark kiri, menu kanan.
- Tidak ada lebar maksimum / padding sisi / jarak antar-section yang tercatat secara numerik (lihat §12).
- Footer: daftar tautan sosial di bawah label "FOLLOW", navigasi "OVERVIEW / ABOUT / WORK / INQUIRE", baris copyright.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (wordmark + menu)
2. Hero — emblem mata + statement
3. Work — carousel horizontal (10 proyek)
4. Testimonials — carousel klik (4 kutipan)
5. About line — kalimat + tautan "Learn More"
6. Footer — FOLLOW / navigasi / copyright

Halaman Work (ditiru): header + daftar proyek (10 proyek, sesuai carousel homepage) + footer. Susunan section halaman Work di luar daftar proyek TIDAK tercatat (lihat §12).
Halaman case study Forkful (ditiru): header + judul proyek + footer. Isi case study TIDAK tercatat (lihat §12).

## 7. PER SECTION
### 7.1 Header (semua halaman)
- Kiri: wordmark "Klara Holm 81".
- Kanan: menu, berurutan: "About" / "Work" / "Inquire".
- Tidak ada elemen lain yang tercatat di header (tidak ada tombol CTA, pencarian, ikon keranjang/akun, pengalih bahasa).
- Perilaku saat scroll (fixed? menyusut? hilang?) TIDAK tercatat (lihat §12).

### 7.2 Hero (homepage)
- Emblem: mata hitam kecil (mata bergaya dengan iris memancar) di tengah, di atas statement.
- Statement (verbatim, serif besar, rata tengah, di atas bidang cream kosong yang besar):
  "Klara Holm 81 creates compelling visual systems and imaginative digital experiences for ambitious brands ready to grow."
- Tidak ada tombol di hero yang tercatat.
- Tidak ada label kecil, angka, atau statistik di hero yang tercatat.

### 7.3 Work — carousel horizontal (homepage)
- Model: strip proyek yang bergeser menyamping (scroll/drag horizontal), bleed di kedua tepi — kartu keluar dari tepi kiri dan kanan. BUKAN grid vertikal.
- Total 10 proyek, berurutan seperti tercatat:
  1. The House That Ove Built — Ecomm (entri 1 dari 2)
  2. The House That Ove Built — Blog (entri 2 dari 2)
  3. Forkful
  4. Root & Loam
  5. Join Juno
  6. KinCompass
  7. Wren's Cove
  8. Ten Tiny
  9. Shared Days Navigator — "Coming Soon"
  10. Goodleaf Paper
- Tiap kartu: gambar full-bleed. Judul dan tautan "Visit Website" atau "Case Study" muncul saat hover (fade in saat hover).
- Tautan per kartu ("Visit Website" vs "Case Study") — pemetaan tautan ke proyek individual TIDAK tercatat (lihat §12). Yang tercatat: Forkful memiliki case study di /work/forkful.
- Gambar proyek memasok satu-satunya warna di situs: deep navy, olive green, peach, garis red-and-white, fotografi floral. Pemetaan warna/gambar ke proyek individual TIDAK tercatat (lihat §12).

### 7.4 Testimonials (homepage)
- Model: carousel yang bisa diklik (clickable carousel), berisi empat kutipan klien.
- Klien, berurutan seperti tercatat:
  1. Kelda Pryor
  2. Dae-Ra Moon (Shopfront Theory)
  3. Corin Kessler (Solvane Renewables / Fernsoft)
  4. Bram Iverson (Mopetune)
- ISI kutipan TIDAK tercatat verbatim di research — JANGAN dikarang (lihat §12).
- Kontrol carousel (panah/dot/teks tombol) TIDAK tercatat (lihat §12).

### 7.5 About line (homepage)
- Teks (verbatim):
  "Klara Holm 81 is the design practice of Klara Holm, focused on crafting brand systems and bringing them to life on the web."
- Tautan: "Learn More" (menuju /about, sesuai pola navigasi).
- Tidak ada teks lain yang tercatat di section ini.

### 7.6 Footer (semua halaman)
- Label "FOLLOW" — tautan sosial, berurutan: Instagram, Pinterest, Behance, LinkedIn, Substack.
- Navigasi footer: "OVERVIEW" / "ABOUT" / "WORK" / "INQUIRE".
- Baris copyright (verbatim):
  "© 2026 Klara Holm 81 LLC"
  "Made with ♥ in Valmarin"
- URL tujuan tautan sosial dan tautan "OVERVIEW" TIDAK tercatat (lihat §12).
- Tidak ada alamat email, telepon, alamat fisik, atau form newsletter yang tercatat di footer.

### 7.7 Halaman Work (/work)
- Daftar proyek yang sama dengan carousel homepage (§7.3): 10 proyek.
- Susunan/tampilan halaman Work di luar daftar proyek (judul halaman, intro, layout kartu) TIDAK tercatat — replika memakai daftar proyek yang sama dengan homepage, dengan header dan footer yang sama (lihat §12).

### 7.8 Halaman case study Forkful (/work/forkful)
- Judul proyek: "Forkful". URL: /work/forkful.
- Isi case study (deskripsi, gambar, hasil, teks) TIDAK tercatat — replika hanya menampilkan judul proyek dengan header dan footer yang sama, dan menandai isi yang belum terekam (lihat §12).

### 7.9 Halaman About (/about) — di luar cakupan build utama
- Hanya About line homepage yang tercatat (§7.5). Isi halaman About TIDAK tercatat.

### 7.10 Halaman Inquire (/inquire) — di luar cakupan build utama
- Hanya diketahui sebagai halaman formulir kontak (Fase 0). Field form, urutan, placeholder, dan teks TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
- Eye emblem: motif mata hitam kecil dengan iris memancar, di tengah hero, di atas statement. Sifat animasi emblem (statis/bergerak) TIDAK tercatat (lihat §12).
- Work carousel: HORIZONTAL — strip bergeser menyamping lewat scroll/drag; bleed di kedua tepi. BUKAN grid vertikal, BUKAN carousel klik panah (model yang tercatat adalah scroll/drag).
- Hover kartu proyek: judul dan tautan "Visit Website" atau "Case Study" muncul (fade in) saat hover; saat tidak di-hover hanya gambar yang terlihat.
- Testimonial carousel: carousel yang bisa diklik; siklus melalui empat kutipan. Mekanisme klik yang persis (panah/dot) TIDAK tercatat.
- Animasi lain: tidak ada yang tercatat secara spesifik. Gambar hero dan work termuat setelah jeda singkat (render penuh setelah jeda).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee kartu proyek di bawah hero | auto (kontinu) | Baris bawah kartu proyek bergulir horizontal tanpa henti; posisi kartu jelas bergeser antar frame sampling; 305.332 dari 1.918.080 px berubah selama ~6 detik (sebagian pemuatan gambar, sebagian marquee) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud) |
| 2 | Tumpukan testimoni mengipas saat diklik | klik | Klik kartu testimoni memutar tumpukan — klik kartu Kelda Pryor membawa kartu pink Dae-Ra Moon (SHOPFRONT THEORY) ke depan, kartu-kartu mengipas/berputar | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud) |
| 3 | Hero dan gambar termuat bertahap, tanpa preloader | load | Hero langsung terlihat saat load (tidak ada preloader yang teramati); gambar termuat bertahap — 3 ter-decode di capture pertama, 7 ter-decode setelah ~6 detik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud) |
| 4 | Work carousel bergeser via drag/scroll | drag | TIDAK terverifikasi di observasi: yang teramati live adalah marquee otomatis (baris 1), bukan strip yang digeser drag/scroll; drag/scroll manual tidak diuji di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi |
| 5 | Judul dan tautan kartu muncul saat hover (fade in) | hover | Hover kartu Forkful tidak menghasilkan perubahan terlihat — tetapi kartu berada di marquee yang bergerak dan tidak tampil saat momen hover, jadi hasil ini tidak meyakinkan; fade-in judul/tautan belum terkonfirmasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu saat kartu berhenti/tampil di viewport, catat apakah judul dan tautan "Visit Website" / "Case Study" fade in |
| 6 | Animasi emblem mata | auto | Sifat animasi emblem (statis atau bergerak) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati emblem mata beberapa detik, catat apakah iris/kelopak bergerak |
| 7 | Durasi dan easing marquee kartu proyek | auto | Kecepatan marquee, durasi putaran, dan easing tidak diukur | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur kecepatan/durasi satu putaran marquee dan catat apakah marquee berhenti saat hover |
| 8 | Kontrol dan transisi tumpukan testimoni | klik | Bentuk kontrol (klik kartu langsung vs panah/dot) dan transisi antar kutipan belum tercatat rinci; yang teramati hanya klik kartu memutar tumpukan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat apakah ada panah/dot, dan durasi/arah transisi pengipasan |
| 9 | Perilaku header saat scroll | scroll | Apakah header fixed, menyusut, atau hilang saat scroll tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan catat perilaku header |
| 10 | Animasi entrance/scroll section lain | scroll | Tidak ada parallax atau section pinned yang teramati; fade-in saat section muncul tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dari atas ke bawah, catat gerakan tiap section (termasuk apakah ada fade-in) |

- State komponen: loading state teramati sebagian (gambar masuk setelah jeda singkat). Empty/no-data, error, disabled, filter/sort/search, pagination/load more/infinite scroll — TIDAK ADA yang tercatat di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Satu-satunya alur: navigasi antar-halaman (menu → About / Work / Inquire; kartu proyek → case study / situs eksternal; "Learn More" → About).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat secara numerik di sumber). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Apakah ada menu hamburger di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang tercatat.
- Tidak ada tombol CTA di hero yang tercatat.
- Tidak ada form, popup, modal, atau banner cookie yang tercatat di homepage.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat; tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat; tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tanggal, alamat, atau kontak lain di footer selain yang tercantum di §7.6.

## 12. YANG BELUM PASTI
- Isi kutipan testimoni (keempat kutipan) — TIDAK tercatat verbatim di research. JANGAN dikarang. Di replika, tampilkan nama + afiliasi klien saja dengan penanda isi kutipan belum terekam.
- Kontrol carousel testimoni (panah/dot/teks tombol) — tidak tercatat.
- Pemetaan tautan "Visit Website" vs "Case Study" ke tiap proyek — tidak tercatat, kecuali Forkful (case study /work/forkful).
- Pemetaan warna/gambar proyek ke tiap proyek (deep navy, olive green, peach, red-and-white, floral) — tidak tercatat per proyek.
- Susunan section halaman Work di luar daftar proyek; judul halaman dan teks intro halaman Work — tidak tercatat.
- Isi halaman case study Forkful (dan case study lainnya) — tidak tercatat.
- Isi halaman About dan halaman Inquire (field form, urutan, placeholder) — tidak tercatat.
- URL tujuan tautan sosial footer dan tautan "OVERVIEW" — tidak tercatat.
- Perilaku header saat scroll; berat font yang persis; radius sudut; bayangan; garis pemisah; lebar maksimum dan padding sisi — tidak tercatat secara numerik.
- Animasi emblem mata (statis atau bergerak) — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tidak ada yang tercatat — konten portfolio statis.
- Foto berhak cipta: semua gambar proyek tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (panel warna/gradien sesuai deskripsi warna) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Hex dan nama font: TIDAK dipublikasikan di sumber mana pun — semua nilai di replika adalah perkiraan visual dari deskripsi warna/gaya, bukan nilai stylesheet.
- KONFLIK (observasi live 23 Nov 2026): baris kartu proyek live adalah marquee otomatis yang bergulir tanpa henti, BUKAN strip drag/scroll seperti yang tercatat di riset — klaim drag/scroll di §8A baris 4 TIDAK terverifikasi di observasi; live juga menampilkan grid work statis (9 proyek) di bawah marquee, yang belum tercermin di spesifikasi. Testimoni live adalah tumpukan kartu yang mengipas/berputar saat diklik, bukan carousel kutipan biasa.
