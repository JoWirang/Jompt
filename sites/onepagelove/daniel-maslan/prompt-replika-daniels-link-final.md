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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~15:25 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3 + chunk JS relevan). Homepage HTTP 200, 24.432 byte, 0,81 detik. Next.js. Cek silang curl: "Cinder Press Works" 10×.

- CSS dibedah: `/_next/static/css/69844f064e66cb10.css` (15.272 B — Tailwind). JS dibedah: `/_next/static/chunks/app/page-671e299297d32cd2.js` (37.964 B — komponen homepage: mouse-follow + drag sofa); `/_next/static/chunks/373-80b7a454ea668c28.js` (249.535 B — library react-spring / use-gesture, dicek seperlunya).
- CSS: hanya `@keyframes spin` → `animation:spin 1s linear infinite` (class `.animate-spin`, 1 detik); transisi generik Tailwind `transition-duration:.15s` (0,15 detik), `transition-all`, `ease-in-out`. (Perangkap: angka "15s" yang muncul di regex mentah berasal dari `.15s` = 0,15 detik, bukan 15 detik.)
- Font: `Inter` (`__Inter_f367f3`, fallback `__Inter_Fallback_f367f3`). Tidak ada tag `<h1>` di HTML homepage (nama "Cinder Press Works" dirender React, bukan `<h1>`).
- Warna: `#A1D5E0` (pill biru), `#9CBF78` (hijau), `#E09C56` (oranye), `#E0C5CF` (pink), `#292524`, `#e6e6e6`, `#fff`.
- Radius: `.25rem`, `.375rem` (rounded-md), `.5rem`, `9999px` (rounded-full).
- Ukuran teks: skala Tailwind .75rem / .875rem / 1rem; teks bubble "Drag me!" `text-xs` (0,75rem).
- Video MoMA: tag `<video class="next-video-bg-video" muted loop playsInline data-next-video="ready">` di kartu proyek-0 (MoMA); di JS proyek, video `autoPlay`, `muted`, `loop`. Tidak ada durasi video yang tercatat — "Unable to play media" adalah kegagalan putar, bukan animasi waktu.
- Mouse-follow preview (JS, page chunk): `window.addEventListener("mousemove", …)` menyimpan `{x: clientX, y: clientY}`; preview diposisikan `transform: translate(<clientX>px, <clientY>px)` **langsung, tanpa lerp** (posisi = posisi kursor apa adanya, offset `ml-4 mt-4`, ukuran `w-[300px] aspect-[1.75]`, hanya `lg:block`). Tampil/hilang via react-spring `useTransition`: `from {opacity:0, scale:.9}` → `enter {opacity:1, scale:1}` → `leave {opacity:0, scale:.9}`, **tanpa config durasi tertulis** (spring default react-spring — tidak ada nilai ms di kode). Konten per proyek: `t.video` / `t.image` dari data proyek yang di-hover (`onMouseEnter` set index, `onMouseLeave` reset -1). Kartu juga memakai `IntersectionObserver` (threshold .5, rootMargin "-25% 0px -45%") untuk preview mobile.
- Drag sofa (JS, page chunk): `useGesture` — `onDragStart` / `onDrag` menggerakkan piece mengikuti pointer (`Y.start({x, y})` dari `movement`, tanpa durasi ms — spring default); `tap` = rotate; state `k` mengganti bubble "Drag me!" → "Click to rotate me!" (desktop) / "Tap to rotate me!" (mobile) dan memunculkan tombol "Reset" / "Save" (`pointer-events-auto rounded-md border … bg-gray-100`). Nilai spring yang tertulis: bounce loop `tension:70, friction:12`, `delay: 25*index+500` (pertama kali) / `500` (berikutnya), `loop:!0`; kemunculan piece `from:{scale:0} → enter:{scale:1}`, `config: stiff`, `delay: 25*index+500`. Ilustrasi: `transform:rotateX(54.7deg) rotateZ(-45deg)`, `transform-style:preserve-3d`; ada `style:{y: U.to([0,.5,1],[0,-20,0])}` (bounce vertikal -20px).
- Preview mobile: spring `tension:210, friction:20`, `delay:50` (50 ms), `from:{x:"100%"} → enter:{x:"0%"} → leave:{x:"-100%"}`.
- CATATAN PEMETAAN §8A:
  - r1 (load, tanpa loader) — terminal-only. Tidak ada loader di kode. "Tidak tercatat".
  - r2 (hover, preview mengambang mengikuti kursor + ganti konten per proyek) — TERPETAKAN (mekanisme). Kode mengonfirmasi persis yang teramati: listener `mousemove` → `translate(clientX, clientY)` langsung tanpa lerp; konten preview diambil dari data proyek yang di-hover (video/gambar per proyek). **Durasi: tidak tercatat** — tampil/hilang memakai spring default react-spring (opacity 0→1, scale .9→1) tanpa nilai ms tertulis di kode; gerak mengikuti kursor tidak punya durasi (posisi = kursor).
  - r3 (drag, sofa bergerak, susunan berubah, hint jadi "Click to rotate me!", "Reset"/"Save" muncul) — TERPETAKAN (mekanisme). Kode mengonfirmasi persis yang teramati: `useGesture onDrag` memindah piece mengikuti pointer, tap = rotate, state drag mengganti bubble dan memunculkan tombol "Reset"/"Save". **Durasi gerak drag: tidak tercatat** (spring default, tanpa ms). Nilai spring terukur yang terkait tapi BUKAN durasi drag: bounce loop `tension:70, friction:12`, delay `25*index+500` ms; kemunculan piece scale 0→1 config `stiff`, delay `25*index+500` ms.
  - r4 (hover, "wild", tanpa perubahan) — terminal-only. Tidak ditemukan transisi/animasi khusus pada link "wild" di JS/CSS (hanya transisi generik Tailwind 0,15 detik di halaman). "Tidak tercatat".
  - r5 (video MoMA "Unable to play media") — terminal-only. Tag `<video muted loop playsInline autoPlay>` ada di kode; tidak ada durasi animasi yang bisa dipetakan — ini kegagalan playback, bukan animasi waktu. "Tidak tercatat".
  - r6 (scroll) — terminal-only. Gerak konten hanya ikut scroll; `IntersectionObserver` dipakai untuk memicu preview mobile, bukan animasi scroll. "Tidak tercatat".
