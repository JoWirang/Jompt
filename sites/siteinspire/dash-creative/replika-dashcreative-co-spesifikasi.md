# Spesifikasi Replika 1:1 — Solstice Roasters Lab Creative — https://solsticeroasterslab.example

Gabungan No. 513 (DPS batch 63, SiteInspire). Diobservasi live 28 Nov 2026 ~03:07–03:18 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada kartu proyek ("Brewhall" lalu "Pocketa"), satu halaman kedua dibuka (/work). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Solstice Roasters Lab
- URL: https://solsticeroasterslab.example
- Jenis: situs agensi e-commerce / Shopframe (portofolio proyek + recognition), satu homepage + halaman kedua /work.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hitam, teks putih; sans-serif dicampur serif miring ("Magnetic" dan "brands" dalam serif miring).
- Ribbon 3D "S" besar berwarna oranye-merah glossy di tengah hero.
- Kartu proyek gelap; kartu yang di-hover menjadi abu-abu terang.
- Kartu "Start a project" di kanan atas.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Kiri atas: logo "Solstice Roasters Lab".
- Tengah/kanan: "Work", "About", "Services", "Contact".
- Kanan: kartu "Start a project" dengan teks "Complete our project form to start your digital journey."
- "About", "Services" dan "Contact" tidak dibuka saat observasi; isinya tidak teramati (lihat bagian 12).

## 4. Hero

- Headline besar: "Magnetic commerce for ambitious brands" — "Magnetic" dan "brands" dalam serif miring.
- Tengah: ribbon 3D "S" besar berwarna oranye-merah glossy.

## 5. Isi homepage

- Kolom kanan, kartu-kartu proyek:
  - "Brewhall" / "Redesign and Shopframe 2.0 build for modern coffee collective Brewhall."
  - "Kindle & Co" (deskripsi tidak terbaca di screenshot — lihat bagian 12).
  - "Pocketa" / "Brand identity + Shopframe store creation for next-gen wellness brand Pocketa."
  - "Verdane by Sage" / "Redesign and Shopframe 2.0 build for luxury wellbeing brand Verdane"
  - "Fermenta" / "Award-winning Shopframe 2.0 relaunch for non-alcoholic beer brand Fermenta."
  - "Glass Spring" (deskripsi tidak terbaca di screenshot — lihat bagian 12).
  - "Nuvela" (deskripsi tidak terbaca di screenshot — lihat bagian 12).
- Homepage hanya satu viewport di screenshot; scrolling tidak menghasilkan section baru.
- Tidak ada harga dan tidak ada footer yang terlihat di homepage.

## 6. Footer

- Tidak ada footer yang terlihat di screenshot homepage.
- Footer teramati di halaman Work (lihat bagian 7).

## 7. Halaman kedua — Work (https://solsticeroasterslab.example)

- Heading: "Multi-award-winning Shopframe websites for founder-led brands".
- Grid tujuh proyek yang sama: "Brewhall", "Kindle & Co", "Pocketa", "Verdane by Sage", "Fermenta", "Glass Spring", "Nuvela" (deskripsi proyek tidak terbaca di screenshot halaman Work — lihat bagian 12).
- Section "Recognition" / "We're proud to have our work recognised by leading industry awards for design, innovation, and resul" (terpotong di tepi screenshot — lihat bagian 12).
- Baris Recognition yang terlihat:
  - "Pocketa" / "Marvel Web Awards, SOTD Winner" / "2026"
  - "Pocketa" / "WEBCRAFT Honorable Mention" / "2026"
  - "Pocketa" / "The Storefront Design Awards, SOTD Winner" / "2026"
  - "Fermenta" / "Lumen Awards, Best F&B Website (Gold)" / "2025"
  - "Fermenta" / "WEBCRAFT Honorable Mention" / "2025"
  - "Fermenta" / "Pixelnote Honor" / "2025"
  - "Freehaven" / "Lumen Awards, Best B2B Website (Shortlist)" / "2024"
  - "Sora Gardens" / "Design Index" / "2023"
- Footer halaman Work: "Like what you see?" / "Tell us about your project" / "hello@solsticeroasterslab.example", kartu "Start a project", "London" / "12:11am", dan "Work", "About", "Services", "Contact".

## 8. Animasi

- Load pertama: layar seluruhnya hitam selama beberapa detik, lalu hero dan ribbon 3D muncul (load pertama render setelah sekitar 5 detik).
- Load kedua (reload): halaman tetap seluruhnya hitam selama lebih dari 13 detik menunggu dan tidak pernah render pada percobaan itu; halaman Work kemudian dicapai lewat navigasi langsung dan juga mulai dari hitam, baru terlihat setelah di-scroll.
- Ribbon 3D "S": perlahan berputar/berubah orientasi antar screenshot, terus-menerus dan saat scroll.
- Scroll halaman Work: grid proyek dan baris Recognition fade in dari hitam saat di-scroll ke viewport.
- Hover kartu proyek (diamati 2×, "Brewhall" lalu "Pocketa"): kartu "Pocketa" yang di-hover menjadi abu-abu terang dibanding kartu gelap lainnya — perubahan warna, tanpa gerakan teramati.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load pertama: layar hitam total, lalu hero + ribbon 3D muncul | Load, hero | BELUM TERAMATI (muncul; fade/gerakan masuk tidak teramati) | tidak tercatat |
| 2 | Load kedua (reload): tetap hitam 13+ detik, tidak pernah render | Reload, homepage | BELUM TERAMATI (tidak pernah render pada percobaan itu) | tidak tercatat |
| 3 | Ribbon 3D "S" oranye-merah perlahan berputar/berubah orientasi | Kontinu + scroll, hero | Terverifikasi | tidak tercatat |
| 4 | Scroll reveal grid proyek + baris Recognition (fade in dari hitam) | Scroll, halaman Work | Terverifikasi | tidak tercatat |
| 5 | Hover kartu proyek (kartu jadi abu-abu terang) | Hover, kartu proyek | BELUM TERAMATI (perubahan warna hover; tanpa gerakan teramati) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: header "Solstice Roasters Lab" + "Work", "About", "Services", "Contact" + kartu "Start a project" — hero "Magnetic commerce for ambitious brands" + ribbon 3D "S" — kolom kartu proyek (Brewhall, Kindle & Co, Pocketa, Verdane by Sage, Fermenta, Glass Spring, Nuvela). Halaman kedua /work: "Multi-award-winning Shopframe websites for founder-led brands" — grid tujuh proyek yang sama — "Recognition" (baris-baris penghargaan) — footer ("Like what you see?", "Tell us about your project", "hello@solsticeroasterslab.example", "London" / "12:11am").

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Load kedua yang gagal (hitam 13+ detik, tidak pernah render) dicatat di sini dan di baris 2 §8A; build menampilkan state ter-render, bukan layar hitam.
- Baris 1 §8A dicatat BELUM TERAMATI karena yang teramati hanya kemunculan (dari hitam menjadi tampil), tanpa fade atau gerakan masuk yang teramati; baris 4 dicatat Terverifikasi karena fade-in dari hitam saat scroll teramati eksplisit di halaman Work.
- Ribbon di situs asli adalah animasi canvas; build memakai bentuk ribbon statis + rotasi lambat stand-in. Durasi rotasi di build adalah nilai stand-in implementasi (bukan nilai situs); durasi asli "tidak tercatat" dan tidak diklaim sebagai nilai situs.
- Scroll reveal di build memakai IntersectionObserver dengan durasi stand-in 0,6 detik; durasi asli "tidak tercatat" dan tidak diklaim sebagai nilai situs.
- Hover kartu di build berupa ganti warna instan tanpa transisi; gerakan tidak teramati. Nilai terminal yang terkait hover (rollover huruf nav 0,55 detik, top-bar 0,35 detik) milik komponen lain (nav/top-bar), bukan kartu — tetap terminal-only di section INSPEKSI TERMINAL dan tidak dipakai sebagai durasi §8A.
- Deskripsi "Kindle & Co", "Glass Spring" dan "Nuvela" di homepage tidak terbaca di screenshot; di build hanya nama proyek yang ditampilkan.
- "London" / "12:11am" di footer dibangun statis apa adanya (tangkapan saat observasi), bukan jam live.
- Kartu "Start a project" tidak membuka form di build; isi form tidak teramati.
- Warna ribbon oranye-merah dideskripsikan dengan kata-kata; build memakai warna bernama, bukan kode hex situs (hex warna situs tidak ada di CSS yang diunduh — ribbon adalah canvas).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Deskripsi "Kindle & Co", "Glass Spring" dan "Nuvela" di homepage tidak terbaca (terpotong di bawah viewport).
- Deskripsi proyek di halaman Work tidak terbaca di screenshot.
- Teks pengantar Recognition terpotong di tepi screenshot: "...and resul".
- Isi form "Start a project" tidak teramati (form tidak pernah dibuka/diisi).
- Isi halaman "About", "Services" dan "Contact" tidak teramati (tidak dibuka saat observasi).
- Tidak ada cookie modal yang terlihat di screenshot.
