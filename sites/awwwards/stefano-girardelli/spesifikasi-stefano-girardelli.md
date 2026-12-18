# SPESIFIKASI REPLIKA — Atelier Nord North

- URL: https://ateliernordnorth.example
- Jenis situs: portofolio desainer / digital Atelier Nord North — dark, satu halaman utama + /about + /contact
- Tanggal observasi: 27 Nov 2026 (02:44–02:46 +03); homepage di-reload sekali dan di-scroll sampai bawah; /pricing, /about, /blog, /contact dan /careers masing-masing dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Atelier Nord North
- URL: https://ateliernordnorth.example
- Jenis situs: portofolio desainer / digital Atelier Nord North
- Tanggal observasi: 27 Nov 2026 (02:44–02:46 +03), viewport desktop 1919×998
- Judul halaman: homepage tidak terlihat di screenshot; /about "About — Atelier Nord North"; /contact "Contact — Atelier Nord North"; /pricing, /blog, /careers 404 yang sama "404: Not found" (status 404 pada /pricing dan /careers, per data halaman)

## §2. PETA SITUS

Halaman yang terlihat: homepage, /about dan /contact termuat; /pricing, /blog dan /careers 404 yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| About | /about | Termuat |
| Contact | /contact | Termuat |
| Pricing | /pricing | 404 |
| Blog | /blog | 404 |
| Careers | /careers | 404 |

- Tidak ada dialog cookie yang terlihat di screenshot mana pun.
- Jam São Paulo live (JS) di /contact, berdetak per detik, zona America/Sao_Paulo GMT-3.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0D0D0D | Latar halaman |
| Putih | #FFFFFF | Teks utama, garis, logo |
| Pink vivid | #F53D7C | Aksen, garis loader, kata berputar |
| Merah | #FF4D4D | Hover baris work |
| Abu-abu | #777777 | Teks sekunder |

## §4. TIPOGRAFI

- Sans-serif tebal untuk headline hero dan nama kerja; angka statistik besar; body copy sans-serif reguler lebih kecil; teks label kecil (mis. "(PORTFOLIO 2025)", "Scroll", "Menu").
- Tidak ada nama font atau nilai warna yang terlihat di halaman.

## §5. LAYOUT UMUM

- Satu kolom terpusat dengan margin lebar; header dan footer fixed/navigasi minimal; hero dengan heading besar dan karya artwork lebar; baris kerja dua kolom (nama + tahun + kategori); blok statistik dengan angka besar; footer besar.

## §6. URUTAN SECTION PER HALAMAN

Homepage: loader (termasuk header "AN — PORTFOLIO" dan "LOADING ASSETS" + counter ke 100 + garis pink) → hero (headline + rotating word + dua tombol) → karya artwork hero → baris work (5 entri) → tombol "WATCH DEMO REEL" → "Featured Project" (Framewise / "The Art of Creation") → statistik (14+/8+/600+/11) → "Featured Project" (Nimbus Athletic / "The World of Nimbus Athletic" + "VIEW CASE STUDY") → bagian "Work" (kategori + "VIEW ALL WORK") → statistik kedua (600+/55/12) → "Selected Awards" → "Selected Clients" → blok "About Me" → footer.
About: header → hero H1 "About" → kolom teks diri (ringkas, diringkas) → angka "8+" tahun → section "Experience" (7 baris) → section "Education" → "Skills" → "Services" → "Awards" → "Selected Clients" (termasuk Macrosoft Systems) → "References" (nama) → "My Approach" → "Passions & Hobbies" → footer.
Contact: header → H1 "Let's work together." → info email, lokasi dan jam São Paulo live → form.
404: halaman hitam polos: "404: Not found" + "Path: /<path>" + logo "A" dengan api pink.

## §7. PER SECTION

- Loader: "AN — PORTFOLIO" + "LOADING ASSETS" + counter ke 100 + garis pink. Loader terlihat saat observasi (sumber: screenshot dan data halaman), tapi durasi dan timing-nya tidak ditentukan.
- Hero: headline hitam dengan "ATELIER NORD NORTH" dan "I'm Atelier Nord North" + rotating word (brands, products, interfaces, games, apps, experiences, websites); sub-copy tentang fokus desain; tombol "WATCH DEMO REEL" (tidak diputar saat observasi — replika hanya menampilkan tombolnya tanpa klaim video) dan "AVAILABLE FOR FREELANCE". Artwork hero berupa panel artwork lebar bergaya game-UI (dengan angka uang seperti $39.99 di dalamnya — itu ISI ARTWORK, bukan harga layanan).
- Baris work: lima entri dengan nama, tahun dan kategori:
  - "Framewise" (2025 / "The Art of Creation" / Web Design)
  - "Nimbus Athletic" (2025 / "The World of Nimbus Athletic" / Web Design)
  - "Cascade Cola" (2024 / "The World of Cascade Cola" / Web Design)
  - "Pellucid Soda" (2024 / "The World of Pellucid Soda" / Web Design)
  - "Mapleburger" (2024 / "The World of Mapleburger" / Web Design)
  Pada hover, baris berubah pink/merah terang dengan badge "OPEN ↗" dan gambar preview mengikuti kursor (replika pakai panel berlabel yang mengikuti kursor, BUKAN gambar asli).
- Featured Project: "Framewise" — "The Art of Creation"; "Nimbus Athletic" — "The World of Nimbus Athletic" + "VIEW CASE STUDY"; "Pellucid Soda" — "The World of Pellucid Soda" (dalam list "Selected Clients" / work lainnya).
- Statistik: "14+" / "8+" / "600+" / "11" (count-up JS); lalu "600+" / "55" / "12" (count-up JS).
- "Selected Awards": list penghargaan (nama tidak terbaca penuh di screenshot; hanya bagian atas daftar yang terlihat).
- "Selected Clients": termasuk Nimbus Athletic, Cascade Cola, Pellucid Soda, Mapleburger, Macrosoft Systems.
- "About Me": "Hi, I'm Atelier Nord North — a multidisciplinary designer focused on interfaces, brands, and digital experiences. (Diringkas dari teks halaman.)" Tombol "MORE ABOUT ME".
- Footer: besar, "ATELIER NORD NORTH" + email, sosial (LinkedIn, Instagram, X), "© 2025 Atelier Nord North" (tahun di footer tidak terverifikasi penuh — tulis "© 2025").
- /about: H1 "About". Teks diri yang diringkas: Atelier Nord North dari São Paulo, Brasil, berbasis di São Paulo, 8+ tahun pengalaman, bekerja dengan brand global. Section "Experience" (7 baris: brand/perusahaan + peran + tahun — nama lengkap tidak semua terbaca; jangan karang detail yang tidak terlihat). Section "Education", "Skills", "Services", "Awards", "Selected Clients" (termasuk Macrosoft Systems), "References" (nama tidak terbaca), "My Approach", "Passions & Hobbies" — judul-judul section terlihat, isinya tidak dibaca penuh saat observasi.
- /contact: H1 "Let's work together." Info: email dan lokasi (São Paulo) + jam São Paulo live berdetak per detik (zona America/Sao_Paulo GMT-3). Form (hanya terlihat, tidak diisi/dikirim): "Name", "Email", "Message", tombol "Send Message" (label tidak terverifikasi penuh).
- 404: halaman hitam polos: "404: Not found" + "Path: /<path>" + logo "A" dengan api pink, tanpa nav/footer.
- Angka uang di artwork hero ($39.99 dst.) adalah ISI ARTWORK game-UI, BUKAN harga — replika menampilkan sebagai teks di dalam panel artwork berlabel.
- "3,976 M" adalah ketinggian, bukan uang.
- TIDAK ADA harga layanan di situs ini.

## §8. KOMPONEN & INTERAKSI

- Loader dengan counter 0→100 dan garis pink terlihat saat observasi, tapi durasi dan timing-nya tidak ditentukan.
- Rotating word di headline hero (brands, products, interfaces, games, apps, experiences, websites) — rotasi JS; teks urutan kata terverifikasi, tapi interval tidak ditentukan.
- Counter statistik count-up JS terlihat saat observasi; nilai akhir terverifikasi, tapi durasi tidak ditentukan.
- Hover baris work: baris berubah pink/merah terang + badge "OPEN ↗" + gambar preview mengikuti kursor (replika: panel berlabel mengikuti kursor, BUKAN gambar asli).
- Tombol "WATCH DEMO REEL" tidak diputar — replika hanya menampilkan tombolnya tanpa klaim video dan tanpa tag video.
- Tidak ada video autoplay yang terlihat bermain saat observasi.
- Tidak ada dialog cookie.
- Menu navigasi (header) tidak dibuka saat observasi.

## §9. ALUR

- Form kontak di /contact (lihat §7) — hanya dilihat, tidak diisi atau dikirim.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga layanan.
- Tidak ada video autoplay.
- Tidak ada dialog cookie.
- Tidak ada halaman /pricing, /blog atau /careers (404 yang sama).

## §12. YANG BELUM PASTI

- Durasi/timing loader (counter 0→100), rotating word, dan count-up statistik tidak ditentukan saat observasi.
- Nama lengkap baris Experience, daftar Awards, References, dan isi detail section /about tidak dibaca penuh saat observasi — replika hanya menampilkan judul section dan isi yang terverifikasi, tanpa mengarang detail.
- Judul halaman homepage dan label tombol form kontak tidak terverifikasi penuh.
- Tujuan semua tautan tidak diklik — tidak terverifikasi.
- Tahun footer ("© 2025") tidak terverifikasi penuh.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader 'AN — PORTFOLIO' + 'LOADING ASSETS' + counter 0→100 + garis pink | Page load | Loader terlihat saat observasi; durasi dan timing-nya tidak ditentukan | tidak tercatat | V |
| 2 | Rotating word headline hero (brands/products/interfaces/games/apps/experiences/websites) | Page load | Rotasi JS terlihat; urutan kata terverifikasi, interval tidak ditentukan | tidak tercatat | V |
| 3 | Counter statistik count-up (14+/8+/600+/11) | Scroll | Count-up JS terlihat; nilai akhir terverifikasi, durasi tidak ditentukan | tidak tercatat | V |
| 4 | Counter statistik count-up (600+/55/12) | Scroll | Count-up JS terlihat; nilai akhir terverifikasi, durasi tidak ditentukan | tidak tercatat | V |
| 5 | Hover baris work → pink/merah + badge 'OPEN ↗' | Hover | Hover terlihat; baris berubah pink/merah terang dengan badge 'OPEN ↗' | 0,7s cubic-bezier(.16,1,.3,1) (transform, .row__link:before — sapuan latar pink; judul translate 12px tanpa transition sendiri) | V |
| 6 | Preview mengikuti kursor (work hover) | Hover | Preview mengikuti kursor terlihat; replika pakai panel berlabel, BUKAN gambar asli | 0,6s cubic-bezier(.16,1,.3,1) (transform .cursor__bubble scale 0→1) + teks orbit 9s linear infinite (cursor-orbit) | V |
| 7 | Jam São Paulo live di /contact (detik) | Page load | Jam live berdetak per detik terlihat; zona America/Sao_Paulo GMT-3 | tidak tercatat | V |
| 8 | Animasi fade/slide saat scroll | Scroll | Animasi fade/slide saat scroll tidak diamati atau ditiming secara jelas | 1,1s cubic-bezier(.16,1,.3,1) (opacity + transform, [data-reveal].is-in; delay var(--d,0s)) | B |
| 9 | Video autoplay (hero / 'WATCH DEMO REEL') | Page load | TIDAK ADA video yang terlihat bermain; tombol 'WATCH DEMO REEL' tidak diputar saat observasi | autoplay + muted + loop + playsInline terverifikasi di HTML mentah (hero welcome.mp4 + 2 video bthud data-autoplay); durasi klip tidak tercatat | X |
| 10 | Animasi garis loader (progress) | Page load | Garis pink terlihat; durasi progress tidak ditentukan | tidak tercatat | B |
| 11 | Hover tombol / tautan (transisi warna) | Hover | Hover tombol tidak diuji secara detail saat observasi | 0,6s cubic-bezier(.16,1,.3,1) (transform .btn:before; background-size .u-link) | B |
| 12 | Menu navigasi (header) | Klik | Menu header tidak dibuka saat observasi | 0,8s cubic-bezier(.77,0,.175,1) (clip-path .menu) + roll teks nav 0,6s cubic-bezier(.16,1,.3,1) | B |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
