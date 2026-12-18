# SPESIFIKASI REPLIKA — Kestrel Studio Press
# URL: https://kestrelstudiopress.example
# JENIS SITUS: Company profile / portfolio (perusahaan produksi foto)
# Tanggal observasi: 22 Nov 2026 (the gallery batch 2, site 18)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/gallery-research-2-2026-11-22.md Section 7 "Kestrel Studio Press (Kestrel Studio Press)"
# (observasi live Fase 1, 22 Nov 2026) + replika-website/gallery-fase-0-batch2-2026-11-22.md
# Section 18 "Kestrel Studio Press" (Fase 0). the gallery/Recent: https://kestrelstudiopress.example
# PENTING: ini Kestrel Studio Press, sebuah perusahaan produksi foto (photo production company) —
# BUKAN merek frozen-yoghurt.

---

## 1. IDENTITAS
- Nama situs: Kestrel Studio Press (Kestrel Studio Press)
- URL: https://kestrelstudiopress.example (the gallery source: kestrelstudiopress.example)
- JENIS SITUS: Company profile / portfolio (perusahaan produksi foto). Bukan toko, bukan blog, bukan SaaS, bukan frozen-yoghurt brand.
- Tanggal observasi: 22 Nov 2026
- Catatan the gallery/Recent (bukan teks situs live): "A photo production company portfolio where overlapping editorial images animate across a white canvas, revealing projects for MX, Q Monthly, and more." 5y ago. Impressions 110.9K, Outbound 1K, Source kestrelstudiopress.example. Category: Photography. Style: Typographic, Minimal, Large Type, Editorial. Colour: Vibrant. Type: Agency, Portfolio. Interaction: Transitions. Platform: a site builder.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage + halaman PROJECTS + halaman ABOUT + halaman proyek individual.
- Halaman utama (ditiru dulu): Homepage — https://kestrelstudiopress.example — satu kolase full-screen (bukan halaman panjang).
- Halaman 2: PROJECTS — /projects (path terverifikasi di Fase 0) — dicapai dari tautan "PROJECTS" kiri-atas homepage. Isi halaman ini tidak diamati (tautan tidak diklik saat observasi); replika membangunnya sebagai daftar 8 judul proyek yang tercatat di homepage (lihat §7.3).
- Halaman 3: ABOUT — kanan-atas homepage (path tidak tampil di tampilan homepage, tidak ditebak). Dicapai dari tautan "ABOUT" kanan-atas homepage. Isi halaman ini tidak diamati (tautan tidak diklik saat observasi); replika membangunnya sebagai shell yang hanya berisi fakta yang diketahui (lihat §7.4).
- Halaman proyek individual: tiap tile/ubin proyek di homepage membuka halaman proyek individual (menurut Fase 0). Tidak ada halaman proyek individual yang dibuka saat observasi; tidak ada satu pun yang dibangun dalam pass ini (lihat §12).
- Hierarki: Homepage halaman primer; PROJECTS dan ABOUT halaman sekunder; halaman proyek individual halaman anak dari homepage/PROJECTS. Urutan replikasi: homepage, lalu PROJECTS, lalu ABOUT.
- Tidak ada login, paywall, atau langganan di mana pun.
- Sifat konten: STATIS dan dipimpin gambar (foto editorial). Sebagai perusahaan produksi, halaman proyek kemungkinan berisi video, tapi tidak ada pemutar video yang terlihat di homepage. Tidak ada video, audio, peta, 3D, atau embed yang teramati di homepage. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada mode gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF
- Aksen merah terang (bright red): ~#FF0000–#ED0000 (perkiraan) — dipakai pada: wordmark raksasa "Kestrel Studio Press", tautan nav "PROJECTS" dan "ABOUT", judul hover raksasa (mis. "THE PALE ORCHID"), dan teks + outline kontrol "SEE MORE".
- Foto editorial: warna penuh (full-colour) — warna kulit (skin tones), meja kuning, poster scooter teal, langit biru, latar malam a desert city.
- Tidak ada warna lain yang tercatat untuk teks, garis, atau latar. the gallery tidak mempublikasikan hex — semua hex di atas adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Display: sans-serif condensed, huruf kapital semua, BERAT HEAVY (teramati — berat, padat), ukuran gigantic — dipakai untuk wordmark "Kestrel Studio Press" dan untuk judul hover raksasa seperti "THE PALE ORCHID".
- Nav: sans-serif polos, huruf kapital semua, ukuran kecil, berat regular (teramati) — dipakai untuk "PROJECTS" dan "ABOUT".
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai condensed sans-serif heavy + sans-serif polos yang mirip.
- Radius sudut: tidak ada sudut membulat yang tercatat, kecuali kontrol "SEE MORE" yang berbentuk lingkaran (lihat §7.3).
- Bayangan: tidak ada bayangan yang tercatat.
- Divider/garis pemisah: tidak ada yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed, SATU layar penuh (full-screen) — bukan halaman panjang dengan container.
- TIDAK ADA layout top-to-bottom konvensional: tidak ada hero lalu section lalu footer. Seluruh homepage adalah SATU kolase tetap di atas kanvas putih.
- Wordmark raksasa "Kestrel Studio Press" di tengah, terpotong (cropped) oleh tepi viewport.
- Foto-foto editorial miring (tilted) dan saling tumpang tindih (overlapping), dilapis di atas dan di sekitar wordmark.
- Navigasi: "PROJECTS" kiri-atas, "ABOUT" kanan-atas — keduanya merah, kecil, kapital semua.
- Judul hover raksasa tampil di sepanjang bagian bawah viewport.
- Tidak ada padding sisi / lebar maksimum / jarak antar-section yang bisa dicatat — konsep section tidak berlaku untuk situs ini.

## 6. URUTAN SECTION PER HALAMAN
- Homepage: TIDAK ADA urutan section. Satu-satunya "section" adalah kolase full-screen:
  1. Kolase full-screen (nav "PROJECTS" kiri-atas + "ABOUT" kanan-atas; wordmark raksasa "Kestrel Studio Press" tengah, terpotong tepi viewport; foto-foto editorial miring dan tumpang tindih; kontrol lingkaran "SEE MORE" di atas poster Pale Orchid; judul hover raksasa di bawah viewport saat hover/fokus proyek).
- Halaman PROJECTS: daftar judul proyek (lihat §7.3) — urutan internal halaman ini tidak diamati; replika memakai urutan judul seperti tercatat di observasi.
- Halaman ABOUT: shell — hanya fakta yang diketahui (lihat §7.4).
- TIDAK ADA footer di halaman mana pun (lihat §11).

## 7. PER SECTION
### 7.1 Homepage — kolase full-screen (satu-satunya tampilan)
- Latar: kanvas putih.
- Kiri-atas: "PROJECTS" (merah, kecil, kapital semua, sans-serif polos).
- Kanan-atas: "ABOUT" (merah, kecil, kapital semua, sans-serif polos).
- Tengah: wordmark raksasa "Kestrel Studio Press" — merah terang, condensed, heavy, huruf kapital semua — memenuhi tengah viewport dan TERPOTONG oleh tepi viewport (kiri/kanan dan/atau atas/bawah).
- Foto-foto editorial (delapan atau lebih, miring/tilted, saling tumpang tindih, dilapis di atas dan di sekitar wordmark), isinya seperti teramati:
  1. Seorang wanita berambut gelap panjang memakai atasan merah (woman with long dark hair in a red top)
  2. Dua model (two models)
  3. Adegan pantai/kolam (beach/pool scene)
  4. Glowball Sphere di a desert city pada malam hari (Glowball Sphere in a desert city at night)
  5. Meja kuning dengan croissant dan sebuah kartu ungu (yellow table with croissants and a purple card)
  6. Poster "THE PALE ORCHID" (para pemeran di atas scooter teal)
  7. "FRIENDLY - ORCHARD TV" (two lead actors)
  8. Sampul majalah "Folks" ("SEXIEST MAN ALIVE")
- Tidak ada teks isi, paragraf, angka, harga, atau tanggal di homepage selain judul proyek dan kontrol "SEE MORE" di bawah ini.
- TIDAK ADA: hero copy, tombol CTA (selain "SEE MORE"), form, footer, kontak, tautan sosial.

### 7.2 Judul hover (hover title overlay)
- Mengarahkan kursor (hover) atau memfokuskan sebuah proyek menampilkan judulnya dalam huruf raksasa merah condensed di sepanjang bagian bawah viewport.
- Teramati dengan: "THE PALE ORCHID" (judul raksasa merah condensed di bawah viewport saat hover/fokus di atas gambar Pale Orchid).
- Judul-judul lain yang ada di halaman (dan tampil dengan cara yang sama saat proyeknya di-hover, menurut pola yang teramati): lihat daftar di §7.3.

### 7.3 Judul proyek + kontrol SEE MORE
- Judul proyek yang ada di halaman (verbatim, urutan seperti tercatat di observasi):
  1. "BREWHOUSE SUMMER"
  2. "VOLKOV SOURCED"
  3. "THE PALE ORCHID"
  4. "FRIENDLY - ORCHARD TV"
  5. "AMERICAN LEDGER"
  6. "BREWHOUSE"
  7. "BREWHOUSE REWARDS"
  8. "FOLKS MAGAZINE SEXIEST MAN ALIVE"
- Kontrol "SEE MORE": lingkaran ber-outline merah dengan teks merah "SEE MORE" di dalamnya; posisinya di atas poster Pale Orchid. Teks verbatim: "SEE MORE".
- Pemetaan judul-ke-foto: hanya tiga pemetaan yang terkonfirmasi dari observasi (poster Pale Orchid → "THE PALE ORCHID"; foto Friendly → "FRIENDLY - ORCHARD TV"; sampul Folks → "FOLKS MAGAZINE SEXIEST MAN ALIVE"). Pemetaan lima judul sisanya ke lima foto sisanya TIDAK tercatat di observasi — lihat §12.

### 7.4 Halaman ABOUT (shell)
- Yang diketahui tentang perusahaan: Kestrel Studio Press adalah perusahaan produksi foto (photo production company). Itu saja.
- TIDAK ADA teks about, sejarah, tim, visi/misi, kontak, atau tautan sosial yang tercatat — semuanya tidak boleh dikarang ke dalam halaman ini.
- Halaman ABOUT di replika hanya berisi: nav "PROJECTS" / "ABOUT" (sama seperti homepage), nama "Kestrel Studio Press", dan satu kalimat fakta yang diketahui (lihat §7.4 di atas). Keterbatasan isi halaman ini dicatat di laporan verifikasi, bukan di dalam halaman itu sendiri.

### 7.5 Halaman PROJECTS (daftar)
- Halaman PROJECTS di replika hanya berisi: nav "PROJECTS" / "ABOUT" (sama seperti homepage) dan daftar 8 judul proyek di §7.3 — tidak ada proyek lain yang ditambahkan.
- Tidak ada deskripsi, gambar, tanggal, atau tautan proyek individual yang tercatat untuk halaman ini — semuanya tidak boleh dikarang.

## 8. KOMPONEN & INTERAKSI
- Tautan nav: "PROJECTS" (kiri-atas) dan "ABOUT" (kanan-atas). Keduanya TIDAK DIKLIK saat observasi — perilaku kliknya (halaman tujuan persis) tidak terverifikasi dari klik; path /projects untuk PROJECTS terverifikasi dari Fase 0, path ABOUT tidak tampil.
- Wordmark "Kestrel Studio Press": elemen tampilan raksasa, terpotong tepi viewport; bukan tautan yang terverifikasi.
- Foto proyek (tile kolase): miring dan tumpang tindih; hover/fokus menampilkan judul proyek dalam huruf raksasa merah condensed di bawah viewport (teramati dengan "THE PALE ORCHID").
- Kontrol "SEE MORE": lingkaran outline merah + teks merah "SEE MORE", di atas poster Pale Orchid.
- Scroll: scrolling MENYUSUN ULANG kolase — gambar-gambar bergeser posisi. Scrolling TIDAK membuka section baru, TIDAK menampilkan footer, dan isi halaman tetap kolase yang sama.
- Animasi/load: 8 gambar pertama kali dilaporkan "pending" lalu dimuat (loaded). Tidak ada loader/preloader yang tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Wordmark "Kestrel Studio Press" menyusut jadi logo header | load | "Kestrel Studio Press" merah raksasa memenuhi viewport di atas putih (8 gambar masih pending), lalu menyusut menjadi logo header kecil di tengah atas dan kolase poster proyek muncul; selesai dalam tunggu ~4 detik, durasi persis tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 20) |
| 2 | Judul hover raksasa + cincin kursor "SEE MORE" | hover | Hover poster THE PALE ORCHID menampilkan outline lingkaran merah tipis di sekeliling kursor dengan teks merah kecil "SEE MORE" di dalamnya, dan judul merah raksasa "THE PALE ORCHID" muncul di sepanjang bawah viewport, menutupi kolase | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 20) |
| 3 | Kolase proyek muncul setelah gambar pending | load | 8 gambar masih pending di capture pertama, lalu kolase tersebar muncul (THE PALE ORCHID di tengah, bola Brewhouse kiri, FRIENDLY kanan, majalah FOLKS tengah bawah, flat-lay kuning AMLEDGER kiri bawah) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 20) |
| 4 | Navigasi ke halaman /projects | klik | Klik "PROJECTS" bernavigasi ke /projects — tabel statis merah-di-putih dikelompokkan per tahun ("NEW WORK", "2025", "2024"… "2008") dengan header "▾ TITLE / ▾ PROJECT TYPE / ▾ PHOTOGRAPHER" dan baris seperti "FOLKS MAGAZINE SEXIEST MAN ALIVE / PRINT, EDITORIAL / JED LARKSON" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 20) |
| 5 | Preview poster saat hover baris tabel | hover | Hover baris tabel (dites: "THE PALE ORCHID / PRINT, ENTERTAINMENT / JONAH BELLAMY") menampilkan preview poster Pale Orchid besar di kiri, menutupi tabel; teks baris sendiri tidak berubah warna secara terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 20) |
| 6 | Kolase tersusun ulang saat scroll | scroll | Klaim lama: scrolling menyusun ulang kolase — gambar-gambar bergeser posisi. Live 23 Nov: satu scroll satu halaman tidak berpengaruh terlihat; homepage adalah kolase layar penuh tetap tanpa scroll vertikal yang teramati | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 20) |
| 7 | Animasi kolase otomatis (klaim the gallery) | auto | Menurut the gallery, gambar editorial tumpang tindih "animate across a white canvas". Live 23 Nov: tidak ada gerakan kontinu — posisi kolase identik di screenshot berjarak 5 detik; tidak ada video atau marquee yang teramati | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026, batch 20) |
| 8 | Sorting tabel /projects | klik | Header tabel "▾ TITLE / ▾ PROJECT TYPE / ▾ PHOTOGRAPHER" tampak bisa di-sort; sorting tidak dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap header sort dan catat apakah baris tersusun ulang |
| 9 | Kontrol "SEE MORE" | klik | Lingkaran outline merah + teks merah "SEE MORE" di atas poster Pale Orchid (di observasi 23 Nov tampil sebagai cincin di sekeliling kursor saat hover); perilaku klik tidak tercatat (tidak diklik) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apa yang terjadi saat SEE MORE diklik |
| 10 | Tautan nav ABOUT | klik | Tidak diklik pada observasi 23 Nov; halaman tujuan dan isinya tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: halaman tujuan ABOUT dan isinya |
- State komponen: loading state teramati hanya sebagai gambar "pending" lalu loaded. Empty/no-data state, error state, disabled state, active/selected state, filter/sort/search, pagination/load more/infinite scroll: tidak ada / tidak teramati di situs ini.
- Hover state: hanya judul hover raksasa yang teramati; styling hover tautan nav tidak diisolasi/di-verifikasi sistematis.
- Perilaku yang TIDAK ADA: tidak ada carousel yang diklik, tidak ada accordion, tidak ada tab, tidak ada modal/popup, tidak ada form.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah navigasi: klik "PROJECTS" → halaman PROJECTS; klik "ABOUT" → halaman ABOUT; klik tile proyek → halaman proyek individual (tidak dibuka saat observasi); klik "SEE MORE" → (tujuan tidak terverifikasi; replika mengarahkannya ke halaman PROJECTS — lihat laporan verifikasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat dengan angka di berkas observasi; tampilan yang diamati adalah desktop (kolase full-screen).
- Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia/dicatat di sesi observasi ini. Jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)
- Perilaku kolase saat viewport mengecil (apakah wordmark tetap terpotong, apakah foto tetap tumpang tindih) BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- TIDAK ADA footer di homepage — scrolling hanya menggerakkan kolase yang sama; tidak ada baris copyright, tautan legal, atau kredit di bawah halaman.
- TIDAK ADA informasi kontak (tidak ada email, telepon, atau alamat).
- TIDAK ADA tautan sosial (tidak ada Lensfeed, Chirper/X, atau lainnya).
- TIDAK ADA form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- TIDAK ADA tombol CTA selain kontrol lingkaran "SEE MORE"; tidak ada tombol "back to top".
- TIDAK ADA popup, modal, atau banner persetujuan cookie yang teramati.
- TIDAK ADA newsletter, langganan, akun/login, keranjang, checkout, atau harga.
- TIDAK ADA pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat.
- TIDAK ADA section top-to-bottom (hero, fitur, testimoni, pricing) — homepage hanya satu kolase full-screen.
- TIDAK ADA teks about/sejarah/tim di halaman ABOUT (tidak tercatat — jangan dikarang).

## 12. YANG BELUM PASTI
- Konflik observasi live 23 Nov 2026 (batch 20): klaim lama "scrolling menyusun ulang kolase" TIDAK terverifikasi — satu scroll satu halaman tidak berpengaruh terlihat, homepage kolase layar penuh tetap tanpa scroll vertikal yang teramati; klaim the gallery "animate across a white canvas" TIDAK terverifikasi — tidak ada gerakan kontinu, posisi kolase identik di screenshot berjarak 5 detik, tidak ada video/marquee yang teramati. Isi halaman /projects kini terverifikasi: tabel merah-di-putih dikelompokkan per tahun dengan header sort (sorting belum dites).
- Pemetaan judul-ke-foto: lima judul ("BREWHOUSE SUMMER", "VOLKOV SOURCED", "AMERICAN LEDGER", "BREWHOUSE", "BREWHOUSE REWARDS") belum terpetakan ke lima foto (wanita berambut gelap/atasan merah; dua model; beach/pool; Glowball Sphere a desert city malam; meja kuning croissant + kartu ungu). Replika memasangkan kelimanya dalam urutan catatan sebagai placeholder dan mencatatnya sebagai perbedaan di laporan verifikasi — JANGAN anggap pemetaan ini terverifikasi.
- Isi halaman PROJECTS (/projects) dan halaman ABOUT: tautan tidak diklik saat observasi, jadi isi aslinya tidak diketahui; replika hanya memakai daftar judul dan satu fakta perusahaan yang tercatat.
- Tujuan klik "SEE MORE": tidak terverifikasi (tautan tidak diklik); replika mengarahkannya ke halaman PROJECTS.
- Halaman proyek individual: tidak ada yang dibuka; isi, URL, dan apakah berisi video tidak diketahui. Fase 0 mencatat halaman proyek kemungkinan berisi video (sebagai perusahaan produksi), tapi tidak ada pemutar video yang terlihat di homepage.
- Jumlah foto persis: tercatat "delapan atau lebih" (eight-plus); 8 foto dideskripsikan. Apakah ada foto ke-9 atau lebih di luar viewport tidak terverifikasi.
- Posisi, rotasi, ukuran, dan urutan tumpuk (z-order) tiap foto di kolase: tidak tercatat dengan angka/derajat di observasi — replika memakai perkiraan visual (miring, tumpang tindih, di atas/di sekitar wordmark) dan mencatatnya sebagai perbedaan.
- Seberapa jauh / dengan pola apa kolase bergeser saat scroll: teramati "gambar-gambar bergeser posisi", tapi arah, jarak, dan apakah ada posisi akhir tidak tercatat.
- Warna merah persis dan nama font: the gallery tidak mempublikasikan hex atau nama font; hex adalah perkiraan visual.
- Klaim the gallery "revealing projects for MX, Q Monthly, and more": TIDAK terkonfirmasi dari observasi live — judul "MX" dan "Q Monthly" tidak ada di daftar judul proyek yang tercatat, jadi keduanya TIDAK dimasukkan sebagai proyek di replika. Perlu cek ulang di situs asli.
- Layout tablet/mobile — belum terverifikasi (lihat §10).
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto berhak cipta: semua foto editorial tidak bisa disalin mentah — replika memakai stand-in (blok warna/gradien dengan caption yang menyebut isi foto) dan mencatatnya sebagai perbedaan di laporan verifikasi.
