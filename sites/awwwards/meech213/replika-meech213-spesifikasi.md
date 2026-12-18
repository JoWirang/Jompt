# SPESIFIKASI REPLIKA 1:1 — Sable & Co Works

- **URL situs:** https://sablecoworks.example
- **JENIS SITUS:** Portofolio — fotografi dan film
- **Tanggal observasi:** 26 Nov 2026 (observasi visual langsung oleh the inspector, 05:48–06:07 +03, batch 4)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch4-2026-11-26.md`, bagian "## 17. Sable & Co Works" dan "Catatan penutup"
- **Catatan:** hex adalah perkiraan visual. Tidak ada preview image yang digenerate untuk replika ini.
- **Peringatan utama:** di sesi observasi, layer visual situs TIDAK RENDER — 0 gambar HTML ter-decode di setiap halaman, jadi tidak ada foto atau frame video yang benar-benar terlihat. Keberadaan, alt text, dan URL gambar (contoh gambar VELLA yang di-host di cdn.Lumen Worksdev.com) dikonfirmasi hanya di kode halaman. Spesifikasi ini dibangun dari fakta teks/DOM yang terverifikasi, dengan catatan jujur di §12.

---

## 1. IDENTITAS

- **Nama situs:** Sable & Co Works
- **URL:** https://sablecoworks.example
- **Jenis situs:** Portofolio — fotografi dan film Calder Voss ("Sable & Co Works | Photography and Film by Calder Voss")
- **Tanggal observasi:** 26 Nov 2026

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru: homepage + /photo + /video + /about + /book + /photo/vella.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Photo | /photo | Nav "PHOTO" / dial menu |
| Video | /video | Nav "VIDEO" / dial menu |
| About | /about | Nav "ABOUT" / dial menu |
| Book | /book | Nav "BOOK" / dial menu |
| Photo — VELLA | /photo/vella | Tautan proyek / kartu "VELLA Q" |
| Proyek foto lain | /photo/ines-calloway-for-vellum (pertama di homepage) | Tautan proyek homepage |
| Proyek video lain | /video/mara-quillon (terakhir di homepage) | Tautan proyek homepage |

Homepage berisi 42 tautan proyek (pertama "/photo/ines-calloway-for-vellum", terakhir "/video/mara-quillon"). /photo berisi 98 tautan proyek. /video berisi 65 proyek video (pertama "Dina Camber", "/video/dina-camber"). Tidak ada halaman di balik login/paywall yang teramati.

## 3. PALET WARNA

Semua hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet (tidak ada nilai warna yang tercatat di laporan inspeksi).

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Abu-abu muda | #E9E9E9 | Latar homepage (hampir kosong) |
| Abu-abu gelap | #3A3A3A | Kartu foto/video (persegi abu-abu gelap, placeholder jujur) |
| Hitam / teks gelap | #111111 | Teks utama, label menu aktif di dial |
| Abu-abu pucat | #BFBFBF | Label menu tidak aktif di dial |
| Putih | #FFFFFF | Latar subpage (tidak tercatat — perkiraan) |

## 4. TIPOGRAFI

- Display: serif miring untuk baris "IT'S SABLE'S TIME" dan untuk nama proyek pada kartu ("VELLA Q", "Sophia S", "Dina Camber").
- Isi: huruf kapital semua untuk nav ("HOME", "PHOTO", "VIDEO", "ABOUT", "BOOK"), label filter, dan label sosial ("EMAIL", "TWITTER", "FACEBOOK", "INSTAGRAM").
- Berat font, ukuran relatif, dan line-height: tidak tercatat di laporan inspeksi — tidak ditebak.
- Alignment: "IT'S SABLE'S TIME" rata kiri atas; logo "213 SABLE" tengah atas (subpage); nama proyek pada sudut kartu.

## 5. LAYOUT UMUM

- Homepage yang benar-benar terlihat: hampir kosong, abu-abu muda; hanya baris serif miring kiri atas dan dot kecil dengan dua tangan/garis tipis di tengah bawah.
- Subpage: chrome bersama — logo tengah atas, "IT'S SABLE'S TIME" kiri atas, stack sosial kanan atas, menu dial jam di bawah.
- Kartu foto/video duduk di baris miring (slanted rows) dengan nama pada sudut kartu.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat di laporan inspeksi — tidak ditebak.
- Radius sudut: tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (/), atas ke bawah — yang benar-benar terlihat
1. Baris serif miring "IT'S SABLE'S TIME" (kiri atas)
2. Dot kecil dengan dua tangan/garis tipis di tengah bawah, menunjuk ke kanan atas
3. (Hanya di kode, tidak render secara visual: tombol "Menu", nav "HOME", "PHOTO", "VIDEO", "ABOUT", "BOOK", tautan sosial, logo "213 SABLE", footer, 42 tautan proyek)

### /photo, atas ke bawah
1. Chrome bersama subpage (logo, "IT'S SABLE'S TIME", stack sosial, dial menu)
2. Filter: "ALL", "BEAUTY", "BRANDS", "ARTISTE", "FASHION", "MAGAZINES"
3. Grid kartu proyek (98 tautan proyek; kartu hanya persegi abu-abu gelap dengan nama miring)

### /video, atas ke bawah
1. Chrome bersama subpage
2. Daftar 65 proyek video (pertama "Dina Camber"; juga "Brenna Hale", "Luna", "ROWAN NUMBER")
3. Setiap elemen video melaporkan "Unable to play media."

### /photo/vella, atas ke bawah
1. Chrome bersama subpage
2. "VELLA Q"
3. "Scroll to view"
4. "Showing 01 of 20"
5. Heading "Photographs in VELLA"
6. Galeri 20 gambar (di kode; tidak ada yang ter-decode secara visual)
7. "Prev" (Chi V) / "Next" (Sophia S)

### /about, atas ke bawah
1. Chrome bersama subpage
2. "Calder Voss is the name, the Artist & CEO of Sable & Co Works. Owner of SableStudios. Based in Valmarin and relocating to Port Halden fall 2026."
3. Paragraf misi berawalan "My mission is to be a vessel and create timeless art…"
4. Portrait About (tidak render secara visual)

### /book, atas ke bawah
1. Chrome bersama subpage
2. Heading "BOOK"
3. Baris deposit dan pembayaran (lihat §7.6)
4. Form booking (lihat §7.6)
5. Label berputar "BEAUTY", "MAGAZINE", "CINEMATOGRAPHY", "ADVERTISING", "FASHION", "MATERNITY"

## 7. PER SECTION

### 7.1 Homepage — yang benar-benar terlihat
- Baris serif miring: "IT'S SABLE'S TIME" (kiri atas).
- Dot kecil dengan dua tangan/garis tipis di tengah bawah, menunjuk ke kanan atas.
- Tidak ada hero headline lain yang terlihat, tidak ada hero image, tidak ada nav, logo, CTA, section, atau footer yang terlihat.
- Setelah tunggu 10 detik tidak berubah. Scroll tiga layar dan hover tengah tidak mengubah apa pun.

### 7.2 Homepage — yang ada di kode tapi tidak render secara visual
- Tombol "Menu".
- Nav "HOME", "PHOTO", "VIDEO", "ABOUT", "BOOK".
- Tautan sosial.
- Logo "213 SABLE".
- Footer "© All rights reserved. 2026" / "Site by Lumen Works".
- 42 tautan proyek (pertama "/photo/ines-calloway-for-vellum", terakhir "/video/mara-quillon").
- Klik tautan proyek homepage gagal sebagai "not_visible"; klik "Menu" gagal sebagai "covered".

### 7.3 Chrome bersama subpage
- Logo "213 SABLE" tengah atas.
- "IT'S SABLE'S TIME" kiri atas.
- Stack sosial kanan atas: "EMAIL", "TWITTER", "FACEBOOK", "INSTAGRAM".
- Menu dial jam di bawah: halaman aktif gelap, lainnya abu-abu pucat.
- Tujuan sosial (dari kode, tidak diklik): EMAIL mailto:hello@sablecoworks.example, TWITTER https://sablecoworks.example FACEBOOK https://sablecoworks.example INSTAGRAM https://sablecoworks.example

### 7.4 /photo
- Filter: "ALL", "BEAUTY", "BRANDS", "ARTISTE", "FASHION", "MAGAZINES".
- 98 tautan proyek.
- Kartu hanya tampil sebagai persegi abu-abu gelap dengan nama miring.
- Nama kartu yang terverifikasi: "VELLA Q", "Sophia S".

### 7.5 /video
- 65 proyek video, pertama "Dina Camber" ("/video/dina-camber"); juga "Brenna Hale", "Luna", "ROWAN NUMBER".
- Setiap elemen video melaporkan "Unable to play media." — tidak ada yang diputar, jadi autoplay, kontrol, dan durasi tidak bisa diamati.
- Nama kartu yang terverifikasi: "Dina Camber".

### 7.6 /book
- Heading: "BOOK".
- "Deposits are required to save and confirm the date of booking."
- "If cancVELLAd, the deposit is NON-REFUNDABLE."
- "All deposits are taken from Payline, Cashbox, and Zipsend."
- "Zipsend - hello@sablecoworks.example"
- "Payline - hello@sablecoworks.example"
- Kontak: "hello@sablecoworks.example"
- "* Raw images are available for purchase."
- "*Rates may vary based on the specific needs of clients."
- Tidak ada jumlah atau mata uang di mana pun.
- Field form: "FIRST NAME *", "LAST NAME *", "EMAIL ADDRESS *", "PHONE NUMBER", "MESSAGE *".
- Tombol: "SUBMIT".
- Label berputar: "BEAUTY", "MAGAZINE", "CINEMATOGRAPHY", "ADVERTISING", "FASHION", "MATERNITY".

### 7.7 /photo/vella
- "VELLA Q"
- "Scroll to view"
- "Showing 01 of 20"
- Heading: "Photographs in VELLA"
- 20 gambar di kode (tidak ada yang ter-decode secara visual).
- "Prev" (Chi V) / "Next" (Sophia S).

### 7.8 /about
- "Calder Voss is the name, the Artist & CEO of Sable & Co Works. Owner of SableStudios. Based in Valmarin and relocating to Port Halden fall 2026."
- Paragraf misi berawalan "My mission is to be a vessel and create timeless art…" (teks lengkap paragraf tidak tercatat di laporan inspeksi).
- Portrait About tidak render secara visual.

### 7.9 Footer (di kode; tidak terlihat di homepage)
- "© All rights reserved. 2026"
- "Site by Lumen Works"

## 8. KOMPONEN & INTERAKSI

- Menu dial jam bawah: halaman aktif gelap, lainnya abu-abu pucat; dua tangan menunjuk label menu aktif di subpage.
- Kartu foto/video: baris miring (slanted rows), nama proyek miring pada sudut kartu.
- Filter /photo: "ALL", "BEAUTY", "BRANDS", "ARTISTE", "FASHION", "MAGAZINES" — perilaku perubahan isi saat filter diklik tidak terverifikasi.
- Counter /photo/vella: scroll menggerakkan counter "Showing 01 of 20" ke "07/20".
- Prev / Next /photo/vella: "Prev" (Chi V) / "Next" (Sophia S) — perilaku klik tidak terverifikasi.
- Form /book: field "FIRST NAME *", "LAST NAME *", "EMAIL ADDRESS *", "PHONE NUMBER", "MESSAGE *", tombol "SUBMIT" — pengiriman tidak dites.
- Video: semua elemen melaporkan "Unable to play media." — tidak ada yang diputar.
- Tidak ada loader yang terlihat; tidak ada cookie banner, pop-up, atau modal di halaman mana pun.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Dua tangan tengah bawah bergeser sudut sedikit | Otomatis, selama observasi | Tangan/garis tipis bergeser sudut sedikit selama sekitar enam menit | tidak tercatat | V |
| 2 | Dua tangan menunjuk label menu aktif di dial | Navigasi subpage | Di subpage tangan menunjuk label menu aktif di dial jam bawah | tidak tercatat | V |
| 3 | Counter /photo/vella bergerak saat scroll | Scroll di /photo/vella | Counter bergerak dari "Showing 01 of 20" ke "07/20" | tidak tercatat | V |
| 4 | Label berputar di /book | Otomatis | Label berputar: "BEAUTY", "MAGAZINE", "CINEMATOGRAPHY", "ADVERTISING", "FASHION", "MATERNITY" | tidak tercatat | V |
| 5 | Hover kartu foto/video | Hover | Hover kartu foto gagal sebagai "not_visible"; efek hover tidak teramati | tidak tercatat | B |
| 6 | Scroll-reveal | Scroll, saat masuk viewport | Tidak ada scroll-reveal yang berfungsi teramati | tidak tercatat | B |
| 7 | Carousel / efek geser kartu | Scroll / klik | Tidak ada carousel yang berfungsi teramati | tidak tercatat | B |
| 8 | Tombol "Menu" membuka menu | Klik "Menu" | Klik gagal sebagai "covered"; perilaku buka menu tidak teramati | tidak tercatat | B |
| 9 | Klik tautan proyek homepage berpindah halaman | Klik tautan proyek | Klik gagal sebagai "not_visible"; navigasi tidak teramati | tidak tercatat | B |
| 10 | Filter /photo mengubah isi grid | Klik filter "ALL", "BEAUTY", "BRANDS", "ARTISTE", "FASHION", "MAGAZINES" | Perilaku perubahan isi saat filter diklik tidak terverifikasi | tidak tercatat | B |
| 11 | Prev / Next di /photo/vella | Klik "Prev" / "Next" | Perilaku klik tidak terverifikasi; "Prev" (Chi V) / "Next" (Sophia S) | tidak tercatat | B |
| 12 | Dua tangan menunjukkan waktu nyata | Otomatis | Apakah tangan menunjukkan waktu nyata tidak terverifikasi | tidak tercatat | B |
| 13 | Loader awal | Load halaman | Tidak ada loader yang terlihat; homepage langsung abu-abu muda hampir kosong, tetap begitu setelah 10 detik | tidak tercatat | X |
| 14 | Pemutaran video | Otomatis / klik | Setiap elemen video melaporkan "Unable to play media."; tidak ada yang diputar | tidak tercatat | X |
| 15 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie banner, pop-up, atau modal di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 16 | Pengiriman form /book | Klik "SUBMIT" | Form tidak diisi dan tidak disubmit selama observasi; perilaku kirim tidak terverifikasi | tidak tercatat | B |

Terdokumentasi: 4 gerakan. Belum teramati: 12 gerakan/elemen.

## 9. ALUR

- Navigasi: nav "HOME", "PHOTO", "VIDEO", "ABOUT", "BOOK" dan dial menu bawah (perilaku klik Menu dan tautan proyek homepage tidak teramati — klik gagal "covered" / "not_visible").
- /photo/vella: scroll menggerakkan counter "Showing 01 of 20" ke "07/20"; "Prev" (Chi V) / "Next" (Sophia S) tidak diklik.
- Booking (/book): baca syarat deposit, isi form "FIRST NAME *", "LAST NAME *", "EMAIL ADDRESS *", "PHONE NUMBER", "MESSAGE *", klik "SUBMIT" — form tidak diisi dan tidak disubmit selama observasi.
- Pembayaran deposit: "All deposits are taken from Payline, Cashbox, and Zipsend." — "Zipsend - hello@sablecoworks.example", "Payline - hello@sablecoworks.example". Tidak ada jumlah atau mata uang.

## 10. RESPONSIF

- Perilaku mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Observasi dilakukan di desktop (browser cloud).

## 11. YANG TIDAK ADA

- Loader (load pertama dan kedua reload langsung ke homepage abu-abu muda hampir kosong).
- Harga atau mata uang di mana pun di homepage (dan tidak ada jumlah atau mata uang di /book).
- Video yang bisa diputar di homepage (tidak ada video di homepage) dan di /video (semua elemen "Unable to play media.").
- Cookie banner, pop-up, atau modal di halaman mana pun yang dikunjungi.
- Foto atau frame video yang benar-benar terlihat di halaman mana pun (0 gambar HTML ter-decode).

## 12. YANG BELUM PASTI

- Layer visual situs TIDAK RENDER di sesi observasi (0 gambar ter-decode di setiap halaman): tidak ada foto atau frame video yang benar-benar terlihat; keberadaan, alt text, dan URL gambar dikonfirmasi hanya di kode halaman. Homepage praktis tidak bisa dipakai dan portrait About juga tidak render secara visual. Observasi ulang di browser berkemampuan GPU/WebGL masih diperlukan; temuan di atas menggambarkan apa yang benar-benar ditampilkan sesi ini, dan ketiadaan harga, loader, cookie banner, dan video yang bisa diputar adalah seperti yang teramati di sini, bukan bukti mereka tidak pernah muncul.
- Bagaimana situs terlihat atau berfungsi di browser normal berkemampuan GPU/WebGL.
- Apakah dua tangan di dial menunjukkan waktu nyata.
- Perilaku klik tombol "Menu" (gagal "covered") dan klik tautan proyek homepage (gagal "not_visible").
- Perilaku filter /photo, Prev / Next di /photo/vella, dan pengiriman form /book.
- Teks lengkap paragraf misi di /about (hanya awalannya yang tercatat).
- Nama 42 proyek homepage selain yang pertama ("/photo/ines-calloway-for-vellum") dan terakhir ("/video/mara-quillon"); nama 98 proyek /photo selain "VELLA Q" dan "Sophia S"; nama 65 proyek /video selain "Dina Camber", "Brenna Hale", "Luna", "ROWAN NUMBER".
- Warna hex pasti, berat font, ukuran font, lebar container, padding, jarak antar-section (tidak tercatat).
- Durasi semua animasi (tidak tercatat).
- Perilaku hover (tidak dites secara berhasil), scroll-reveal, dan carousel.
- Perilaku mobile/tablet.
- Tujuan tautan sosial hanya terverifikasi dari kode, tidak diklik.
