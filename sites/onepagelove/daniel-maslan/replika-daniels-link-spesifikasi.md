# Spesifikasi Replika 1:1 — Cinder Press Works — https://cinderpressworks.example

Gabungan No. 907 (DPS batch 142, OnePageLove). Diobservasi live 29 Nov 2026 ~15:14 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua eksternal MoMA. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner di homepage; panel cookie ada di halaman kedua eksternal MoMA (§12).

## 1. Identitas

- Nama situs: Cinder Press Works
- URL: https://cinderpressworks.example
- Jenis: portofolio pribadi design engineer (ilustrasi isometrik interaktif + daftar proyek terpilih).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner di homepage.

## 2. Struktur

- Kiri atas: heading tebal "Cinder Press Works". Di kanannya, ilustrasi isometrik besar: sofa dan kursi modular, pohon palem dan tanaman kecil di atas tanah abu-abu pucat. Bubble putih "Drag me!".
- Perkenalan di bawah nama, lalu "Selected Projects" dengan kartu-kartu proyek satu kolom, tiap kartu punya area gambar/video besar di atas judul.
- Footer: "Get in touch" / "Say hello — hello@cinderpressworks.example" + pill "Copy", "Linkedin", "Instagram", "Cinder Press Works © 2026".
- Halaman kedua = EKSTERNAL MoMA (momarnd.moma.org) — hanya didokumentasikan, TIDAK dibangun.
- Urutan halaman: nama — ilustrasi interaktif — perkenalan — "Selected Projects" — kartu proyek — footer.

## 3. Warna

- Latar abu-abu pucat, teks hitam, ilustrasi biru sedang dan biru pucat, pohon palem hijau, pill biru pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Sans-serif tebal besar untuk nama dan judul proyek, sans-serif reguler yang lebih kecil untuk perkenalan dan deskripsi proyek, label pill kecil untuk peran.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Kolom teks kiri yang sempit untuk nama dan perkenalan, ilustrasi lebar di kanan, lalu daftar proyek satu kolom dengan kartu besar.
- Kartu proyek: area gambar/video besar di atas judul, tahun, dan pill peran biru pucat.

## 6. Komponen

- Nama: "Cinder Press Works".
- Ilustrasi isometrik: sofa dan kursi modular, pohon palem dan tanaman kecil di atas tanah abu-abu pucat; bubble putih "Drag me!".
- Perkenalan, selengkapnya seperti yang terlihat: "Hi, I'm a design engineer bringing digital products to life at wild. In my spare time, I'm building modelgram, a platform for sharing 3D models on the web. Previously, I was a designer and developer at Same Same Studio, where I worked with clients like Halfday Iced Tea, Pillowtalk Derm, and Kylie Cosmetics. I'm interested in design tools and 3D on the web. I also have a master's degree in architecture from Princeton University."
- "Selected Projects":
  - "MoMA R&D — 2025 — Role: Designer & Developer" — "MoMA Research & Development provides information and critical tools to identify and explore new directions and opportunities for The Museum of Modern Art and the broader museum field. It is both crucible and catalyst for new ways of thinking" — area video di kartu menampilkan "Unable to play media".
  - "Modelgram — 2024 — Role: Design & Development" — "The easiest way to share your 3D models online."
  - "Halfday Iced Tea — 2024 — Role: Design & Development" — "We helped Halfday Iced Tea with a big site refresh, creating a new product detail page and an interactive product feature section."
  - "Office Party — 2021 — Role: Designer & Developer"
  - "Housemate — 2023 — Role: Designer & Developer"
- Footer: "Get in touch" / "Say hello — hello@cinderpressworks.example" + pill "Copy", "Linkedin", "Instagram", "Cinder Press Works © 2026".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "Cinder Press Works" / "Drag me!"
- "Hi, I'm a design engineer bringing digital products to life at wild. In my spare time, I'm building modelgram, a platform for sharing 3D models on the web. Previously, I was a designer and developer at Same Same Studio, where I worked with clients like Halfday Iced Tea, Pillowtalk Derm, and Kylie Cosmetics. I'm interested in design tools and 3D on the web. I also have a master's degree in architecture from Princeton University."
- "Selected Projects"
- "MoMA R&D" / "2025" / "Role: Designer & Developer" / "MoMA Research & Development provides information and critical tools to identify and explore new directions and opportunities for The Museum of Modern Art and the broader museum field. It is both crucible and catalyst for new ways of thinking" / "Unable to play media"
- "Modelgram" / "2024" / "Role: Design & Development" / "The easiest way to share your 3D models online."
- "Halfday Iced Tea" / "2024" / "Role: Design & Development" / "We helped Halfday Iced Tea with a big site refresh, creating a new product detail page and an interactive product feature section."
- "Office Party" / "2021" / "Role: Designer & Developer"
- "Housemate" / "2023" / "Role: Designer & Developer"
- "Get in touch" / "Say hello — hello@cinderpressworks.example" / "Copy" / "Linkedin" / "Instagram" / "Cinder Press Works © 2026"
- Setelah drag: "Click to rotate me!" / "Reset" / "Save"

## 8. Animasi

- Tidak ada loader; halaman langsung tampil.
- Hover kartu proyek: latar kartu berubah biru-abu pucat dan jendela preview mengambang kecil muncul di samping kursor, mengikuti kursor dan mengganti konten per proyek (MoMA, lalu Modelgram).
- Drag potongan sofa di ilustrasi hero: potongan bergerak, susunan kursi berubah, bubble berubah jadi "Click to rotate me!", pill "Reset" dan "Save" muncul di kanan bawah ilustrasi.
- Hover tautan "wild" di perkenalan: tidak ada perubahan yang terlihat.
- Video kartu MoMA: menampilkan "Unable to play media"; tidak ada pemutaran yang teramati.
- Konten halaman hanya bergerak mengikuti scroll.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Halaman / loader | Tidak ada loader terlihat | BELUM | tidak tercatat | Tanpa loader |
| 2 | Hover | Kartu proyek | Jendela preview mengambang mengikuti kursor dan mengganti konten per proyek — MoMA, lalu Modelgram | Terverifikasi | tidak tercatat | Mouse-follow; posisi = posisi kursor, tanpa lerp (terminal) |
| 3 | Drag | Potongan sofa hero | Potongan bergerak, susunan berubah, hint berubah jadi "Click to rotate me!", "Reset"/"Save" muncul | Terverifikasi | tidak tercatat | Interaksi drag dengan perubahan state teramati |
| 4 | Hover | Tautan "wild" di perkenalan | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 5 | Otomatis | Area video kartu MoMA | Menampilkan "Unable to play media"; tidak ada pemutaran yang teramati | BELUM | tidak tercatat | Video tidak jalan |
| 6 | Scroll | Konten halaman | Konten hanya bergerak mengikuti scroll | BELUM | tidak tercatat | Gerak hanya ikut scroll |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- EKSTERNAL MoMA R&D — https://cinderpressworks.example (terbuka saat "MoMA R&D" diklik).
- "MoMA R&D", "Salon 94: The Future Is Not What It Used to Be", "Salon 56: A Radical Act of Optimism", "Salon 57: In Practice". Panel cookie di kanan bawah menutupi sebagian halaman eksternal itu; tidak diklik (lihat §12).
- Halaman kedua ini EKSTERNAL — hanya didokumentasikan, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Preview mengambang mengikuti kursor (§8A baris 2, Terverifikasi, durasi "tidak tercatat"): build memakai JS ASLI — preview diposisikan mengikuti posisi kursor apa adanya, tanpa lerp (sesuai kode terminal: `translate(clientX, clientY)` langsung, offset `ml-4 mt-4`); tampil/hilang memakai transisi opacity/scale tanpa durasi terukur di kode (spring default react-spring) — build memakai tampil/hilang langsung. Konten preview per proyek: MoMA + Modelgram teramati; konten preview proyek lain (Halfday Iced Tea, Office Party, Housemate) tidak tertangkap di screenshot — build menampilkan judul + deskripsi proyek yang teramati verbatim untuk tiap kartu, dan TIDAK mengarang isi preview lain.
- Drag sofa (§8A baris 3, Terverifikasi, durasi "tidak tercatat"): build memakai JS ASLI — potongan sofa bisa di-drag mengikuti pointer, tap/klik = rotate; bubble "Drag me!" berubah jadi "Click to rotate me!" setelah drag pertama dan pill "Reset"/"Save" muncul. Susunan kembali ke awal setelah reload — build memakai state awal + §11 ini (tidak ada persistensi). Tombol "Save" tampil apa adanya; efek simpannya tidak teramati.
- Video MoMA (§8A baris 5, BELUM): tag video `autoPlay`/`muted`/`loop` ada di kode tapi teramati "Unable to play media" — build menampilkan area video statis dengan teks itu + §11 ini; bukan video yang berfungsi.
- Hover satu kursi di ilustrasi hero ditolak sebagai "covered" oleh potongan yang tumpang tindih — build tidak mengklaim hover per kursi.
- Tidak ada cookie banner di homepage situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman kedua eksternal MoMA — hanya didokumentasikan (§9), TIDAK dibangun.
- Panel cookie di halaman MoMA: "We use cookies" / "We use cookies to enhance your browsing experience and to show you videos from YouTube. You can choose which cookies to accept. For more details related to cookies and other sensitive data, please read the full privacy policy." dengan tombol "Accept all", "Reject all" dan "Manage preferences" — teks ini HANYA dicatat di sini (§12), tidak dibangun sebagai banner, dan tidak ada yang diklik.
- Konten preview proyek selain MoMA dan Modelgram — tidak tertangkap, tidak dikarang.
- Video MoMA — tidak berfungsi ("Unable to play media"), dibangun sebagai area statis.
- Tidak ada banner cookie/privacy di homepage situs ini.
