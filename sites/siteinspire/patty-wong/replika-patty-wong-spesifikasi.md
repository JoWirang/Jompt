# Spesifikasi Replika — Iris Lindholm Two

- **Nama situs:** Iris Lindholm Two
- **URL:** https://irislindholmtwo.example
- **Jenis situs:** Portofolio (creative direction)
- **Tanggal observasi:** Kamis, 26 November 2026, sekitar 10:29–10:31 UTC (observasi visual live desktop)
- **Sumber observasi:** `~/workspace/replika-website-270/inspeksi-visual-batch31-2026-11-26.md`, section #151 Iris Lindholm Two
- **Catatan:** nilai hex di bawah ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet situs asli.

## 1. IDENTITAS

Iris Lindholm Two adalah situs portofolio creative direction — kebanyakan karya Nike — BUKAN toko atau situs penjualan foto. Tidak ada produk yang dijual, tidak ada harga, tidak ada keranjang atau checkout. Situs ini menawarkan portofolio dan jasa creative direction.

## 2. PETA SITUS

Situs banyak halaman. Halaman utama yang direplikasi:

| Halaman | URL | Cara dicapai |
|---|---|---|
| Homepage | https://irislindholmtwo.example | URL langsung / logo "Iris Lindholm Two" |
| Projects | https://irislindholmtwo.example | Nav "Projects" |
| About | https://irislindholmtwo.example | Nav "About" |
| Process (gate password) | https://irislindholmtwo.example | Nav "Process" |
| Detail proyek Air Max | https://irislindholmtwo.example | Link proyek di /projects |
| 404 situs | https://irislindholmtwo.example (dan /blog, /contact, /careers) | URL langsung — menampilkan halaman 404 situs, tanpa redirect |

URL berikut TIDAK memiliki halaman sendiri — semuanya menampilkan halaman 404 situs yang sama, tanpa redirect: `/pricing`, `/blog`, `/contact`, `/careers`. Tidak ada halaman kontak, blog, careers, atau pricing di situs ini.

`/process` adalah URL live tapi diproteksi password — hanya halaman gate yang teramati, bukan konten di baliknya.

## 3. PALET WARNA

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 (perkiraan visual) | Latar homepage — satu viewport hitam penuh |
| Putih | #FFFFFF (perkiraan visual) | Teks monospace di homepage hitam |
| Abu-abu muda | #E8E8E8 (perkiraan visual) | Latar halaman 404 situs |
| Hitam (teks) | #111111 (perkiraan visual) | Teks di halaman terang (/projects, /about, /process, 404) |
| Oranye-merah | #E8481F (perkiraan visual) | Kursor custom melingkar |
| Abu-abu / pasir | tidak tercatat | Gambar bertekstur air/pasir di /about (gambar, bukan warna UI) |

## 4. TIPOGRAFI

- **Homepage:** teks monospace putih di atas latar hitam. Judul "Iris Lindholm Two" dan subtext di tengah viewport.
- **Halaman lain (/projects, /about, /process, 404, detail proyek):** teks sans-serif gelap di atas latar terang. Tidak ada berat font yang terverifikasi secara pasti — tampil reguler.
- **Nav:** huruf kapital, ukuran kecil, rata kanan (kecuali logo kiri).
- **Footer homepage:** teks kecil monospace, kiri bawah "®2023", kanan bawah "hello@irislindholmtwo.example".

## 5. LAYOUT UMUM

- Homepage: satu viewport hitam penuh, satu section saja. Header di atas, blok tengah (link ke /projects), footer di bawah. Tidak ada container sempit — blok tengah memenuhi viewport.
- Halaman daftar/detail: latar terang, header dan footer yang sama seperti homepage (header/footer normal juga tampil di halaman 404).
- Scroll ke bawah tiga layar di homepage tidak menghasilkan perubahan — tidak ada section, heading, gambar, harga, statistik, atau nama lebih lanjut.
- Radius sudut, bayangan, dan garis pemisah: tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://irislindholmtwo.example)
1. Header/nav
2. Hero — satu viewport hitam, blok tengah berupa link ke /projects
3. Footer

### /projects (judul browser "Projects New")
1. Header/nav (item "Projects" dicoret)
2. Filter: "All projects [18]", "Campaigns [10]", "Experiences [5]", "Interiors [4]"
3. Daftar 18 proyek (teks saja sebelum hover)
4. Footer

### /about (judul browser "Iris Lindholm Two – About")
1. Header/nav (item "About" dicoret)
2. Gambar besar bertekstur air/pasir (kiri) + teks ringkasan (kanan)
3. "SERVICES" + 8 layanan
4. Footer

### /projects/air-max
1. Header/nav
2. Judul proyek "2023 MARCH Air Max Maxxed Out" + deskripsi dunia relaunch Air Max / "Air Max Pulse"
3. Viewer 6 slide (panel video berlabel, bukan video yang diputar) dengan kontrol "Play", "Audio Off", "Next", "Prev", "+ More Info", "Close ×"
4. "PROJECT FEATURES"
5. "CREDITS"
6. "ROLE"
7. Footer

### /process (judul browser "Protected page")
1. Header/nav (item "Process" dicoret)
2. Gate password: heading "Please insert password", field placeholder "Enter your password", tombol "Enter"
3. Footer

### Halaman 404 situs (mis. /pricing, /blog, /contact, /careers)
1. Header/footer normal
2. Heading "Page Not Found", teks "The page you are looking for doesn't exist or has been moved"
3. Latar abu-abu muda

## 7. PER SECTION

### 7.1 Homepage — header/nav
Berurutan: "Iris Lindholm Two" (kiri atas), "Projects", "About", "Process" (kanan atas). Tidak ada item nav lain, tidak ada tombol CTA, tidak ada ikon pencarian/keranjang/akun.

### 7.2 Homepage — hero
Seluruh blok di tengah adalah link ke /projects. Teksnya: "Iris Lindholm Two" dan subtext "Creative direction and narrative-led design across experiences, environments, and multimedia storytelling." Tidak ada tombol hero. Satu-satunya section di homepage adalah viewport hitam dengan teks monospace putih ini.

### 7.3 Homepage — footer
Berurutan: kiri bawah "®2023"; kanan bawah "hello@irislindholmtwo.example" (link mailto). Tidak ada link footer lain, nomor telepon, link sosial, atau wording copyright lain.

### 7.4 /projects — filter dan daftar
Filter, berurutan: "All projects [18]", "Campaigns [10]", "Experiences [5]", "Interiors [4]". Kontrol filter tidak diklik saat observasi — perilakunya belum terverifikasi.

18 proyek Nike ber-tanggal, berurutan:
1. "2023 MARCH Air Max Maxxed Out"
2. "2022 SEPTEMBER Nike Forward Made with 75% Less Carbon"
3. "2022 MAY ACG The ACG Guide to Find Your Outdoor Adventure"
4. "2022 MARCH Air Max The Future is in the Air"
5. "JANUARY 2022 Nike SB Don't Make Plans ft. Ishod Wair"
6. "2022 FEBRUARY Tech Pack Built for Tomorrow (cont'd)"
7. "2021 NOVEMBER ACG The ACG Guide to Chilling Out"
8. "2021 AUGUST Tech Pack Built for Tomorrow"
9. "2021 JUNE ACG The ACG Guide to Summering"
10. "2021 APRIL Dunk True to Your Crew"
11. "2020 FEBRUARY Nike x Boys & Girls Club of Chicago All-Star Week"
12. "2019 JUNE NikeLab Re-Creation Center c/o Virgil Abloh"
13. "2019 OCTOBER Nike Live Long Beach & Glendale"
14. "2019 FEBRUARY SNKRS Atlanta Pop-Up"
15. "2018 NOVEMBER NikeLab x Dover Street Market Los Angeles"
16. "2018 MARCH Nike Unlaced Chicago Concept"
17. "2018 FEBRUARY Nike All-Star Week Los Angeles"
18. "2016 NOVEMBER Nike Soho Flagship"

Sebelum hover, daftar hanya teks. Hanya "Air Max Maxxed Out" yang dibuka saat observasi; 17 link proyek lain tidak dibuka.

### 7.5 /about
Gambar besar bertekstur air/pasir di kiri. Di kanan, ringkasan Iris Lindholm Two sebagai "An architect by training, a creative leader by practice, and a storyteller at heart", peran terakhirnya memimpin "Nike Global Lifestyle Brand Creative", termasuk "Nike Sportswear" dan "Nike Kids", dengan kemitraan co-branded "featuring LEGO and Nike Running". Diakhiri "Say hello@irislindholmtwo.example for collaborations and projects."

Di bawah, "SERVICES": "Creative Direction", "Storytelling", "Conceptual Development", "Creative Strategy", "Experience Design", "Architectural Design", "Interior Design", "Visual Design".

### 7.6 /projects/air-max
Judul: "2023 MARCH Air Max Maxxed Out". Deskripsi: dunia relaunch Air Max / "Air Max Pulse", dengan "Maxxed Out Records", artis "Nia Archives" dan "Jeshi", serta "experimental AI techniques". Mencantumkan "PROJECT FEATURES", "CREDITS" (termasuk "Photography: Zhong Lin", "3D & AI: New Format", "Music: Nia Archives") dan "ROLE" — "Global Creative Director, Nike Lifestyle Brand Creative". Angka non-uang yang terlihat di teks Air Max: "37-year-old story".

Viewer: 6 slide. Slide pertama dan slide berikutnya menampilkan tombol "Play" besar di tengah di atas gambar bubble full-bleed, dengan "Audio Off" di atas. Kontrol viewer: "Next", "Prev", "+ More Info", "Close ×". Tidak ada durasi, progress bar, atau autoplay; slide tetap statis dengan "Play" terlihat. Video TIDAK diputar — replika memakai panel berlabel, bukan elemen video.

### 7.7 /process — gate password
Judul browser "Protected page". Heading "Please insert password", satu field password dengan placeholder "Enter your password", tombol "Enter". Form tidak diisi atau dikirim saat observasi. Replika adalah halaman gate apa adanya — tidak berfungsi, bukan halaman konten.

### 7.8 Halaman 404 situs
Judul browser "Not Found". Heading "Page Not Found". Teks "The page you are looking for doesn't exist or has been moved". Latar abu-abu muda dengan header/footer normal. Tanpa redirect. Berlaku untuk /pricing, /blog, /contact, /careers.

### 7.9 Harga / mata uang
TIDAK ADA. Tidak ada angka uang, simbol/kode mata uang, harga, harga plan, harga cetakan, gaji, atau fee di halaman mana pun. Angka non-uang yang teramati: "[18]", "[10]", "75% Less Carbon", "37-year-old story".

## 8. KOMPONEN & INTERAKSI

- Header/nav: link teks biasa; item nav halaman saat ini dicoret (misalnya "Projects" di /projects, "About" di /about, "Process" di /process).
- Hero homepage: seluruh blok tengah adalah satu link ke /projects; tidak ada tombol.
- Daftar proyek: teks saja sebelum hover; hover pada satu proyek memunculkan thumbnail dan menyusun ulang daftar menjadi grid (lihat §8A).
- Viewer Air Max: kontrol "Play", "Audio Off", "Next", "Prev", "+ More Info", "Close ×" tampil tapi tidak diklik dan tidak ada slide yang dimajukan saat observasi.
- Form password /process: satu field + tombol "Enter"; tidak diisi/dikirim.
- Tidak ada loader, cookie banner, pop-up, modal, form newsletter, form kontak, atau form checkout di halaman mana pun.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kursor custom melingkar oranye-merah mengikuti pointer | Pointer bergerak | Lingkaran oranye-merah mengikuti posisi pointer; terlihat di posisi berbeda di screenshot berurutan (tepi kiri, tengah di atas teks hero, di atas gambar proyek) | 0.3s (transisi ukuran lingkaran kursor — height/width, .custom-cursor; gerakan mengikuti pointer digerakkan JS, tanpa durasi di CSS) | V |
| 2 | Thumbnail proyek muncul + daftar tersusun ulang menjadi grid | Hover pada "2023 MARCH Air Max Maxxed Out" di /projects | Dua thumbnail muncul di kiri atas (bubble transparan dan seseorang ber-hoodie); daftar teks tersusun ulang menjadi grid; sebelum hover daftar hanya teks | tidak tercatat | V |
| 3 | Efek hover pada link tengah homepage | Hover pada blok tengah homepage | Tidak ada perubahan visual selain titik kursor bergerak ke titik hover | tidak tercatat | X |
| 4 | Carousel auto-advance | Otomatis / scroll | Tidak ada di situs | tidak tercatat | X |
| 5 | Marquee | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 6 | Animated counter | Scroll / masuk viewport | Tidak ada di situs | tidak tercatat | X |
| 7 | Scroll reveal | Scroll | Tidak ada di situs — scroll tiga layar di homepage tidak menghasilkan perubahan | tidak tercatat | X |
| 8 | Autoplay video | Otomatis saat halaman dimuat | Tidak ada di situs — tidak ada autoplay di halaman mana pun; viewer Air Max tetap statis dengan "Play" terlihat | tidak tercatat | X |
| 9 | Loader / preloader | Muat halaman | Tidak ada di situs — setiap halaman langsung ter-render | tidak tercatat | X |
| 10 | Perilaku klik filter "Campaigns [10]", "Experiences [5]", "Interiors [4]" | Klik filter di /projects | Belum teramati — kontrol filter tidak diklik | tidak tercatat | B |
| 11 | Kontrol viewer video ("Play", "Audio Off", "Next", "Prev", "+ More Info", "Close ×") dan perpindahan slide | Klik kontrol di /projects/air-max | Belum teramati — kontrol tidak diklik dan tidak ada slide yang dimajukan | tidak tercatat | B |
| 12 | Pengiriman form password /process | Klik "Enter" setelah mengisi password | Belum teramati — form tidak diisi atau dikirim | tidak tercatat | B |
| 13 | Perilaku layout mobile/tablet | Ubah ukuran layar | Belum teramati — layout mobile/tablet tidak diverifikasi | tidak tercatat | B |
| 14 | Efek hover pada 17 link proyek lain di /projects | Hover pada proyek selain "Air Max Maxxed Out" | Belum teramati — hanya "Air Max Maxxed Out" yang diuji hover-nya | tidak tercatat | B |

Terdokumentasi: 2 gerakan. Belum teramati: 12 gerakan/elemen.

## 9. ALUR

- Navigasi: klik "Projects" / "About" / "Process" di header → halaman terkait; klik blok tengah homepage → /projects; klik proyek di /projects → halaman detail proyek.
- Gate password: isi field "Enter your password" → klik "Enter" — alur ini TIDAK diuji (tidak diisi/dikirim), jadi hasil akhirnya tidak tercatat.
- Tidak ada alur keranjang, checkout, newsletter, kontak, atau sign-in lain di situs ini.

## 10. RESPONSIF

Layout mobile/tablet tidak terverifikasi — observasi hanya desktop. Jangan ditebak; bagian ini ditulis sebagai belum terverifikasi.

## 11. YANG TIDAK ADA

- Tidak ada pricing / nama plan / billing toggle / free plan / trial di mana pun.
- Tidak ada halaman blog, kontak, atau careers (URL-nya menampilkan 404 situs).
- Tidak ada toko, produk yang bisa dibeli, keranjang, atau checkout.
- Tidak ada loader, cookie banner, pop-up, modal, form newsletter, form kontak, atau form checkout.
- Tidak ada tombol hero di homepage.
- Tidak ada link footer selain email "hello@irislindholmtwo.example"; tidak ada nomor telepon, link sosial, atau wording copyright lain selain "®2023".
- Tidak ada carousel auto-advance, marquee, animated counter, scroll reveal, atau autoplay.
- Tidak ada elemen video yang diputar di halaman mana pun.

## 12. YANG BELUM PASTI

- Layout mobile/tablet.
- Perilaku klik filter "Campaigns [10]", "Experiences [5]", "Interiors [4]".
- Perilaku kontrol viewer Air Max ("Play", "Audio Off", "Next", "Prev", "+ More Info", "Close ×") dan isi slide 2–6.
- Isi 17 halaman detail proyek selain Air Max (tidak dibuka).
- Perilaku pengiriman form password /process dan konten di baliknya.
- Perilaku klik link mailto "hello@irislindholmtwo.example".
- Isi lengkap teks About dan Air Max di luar kutipan yang tercatat (paragraf panjang diringkas dalam laporan observasi).
- Nilai hex warna yang tepat (semua hex di atas adalah perkiraan visual).
- Halaman di luar yang disebutkan di atas tidak diperiksa.
