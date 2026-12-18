# Spesifikasi Replika 1:1 — Iris Lindholm Plus — https://irislindholmplus.example

Gabungan No. 568 (DPS #368, batch 74 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "GREEN MEADOW", satu halaman kedua dibuka (gmeadow.com, Chrome privacy error). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Iris Lindholm Plus
- URL: https://irislindholmplus.example
- Jenis: situs portofolio personal creative frontend developer, satu homepage panjang.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Layar intro hitam, lalu hero putih.
- Bilah atas: nama di kiri, "GET IN TOUCH" di kanan atas.
- Hero: headline besar di tengah.
- Potret anaglyph layar penuh dengan frame bersarang.
- Paragraf tentang (about).
- Daftar work: satu judul besar per layar.
- Image spread UIA2023.
- Bagian lokasi/ketersediaan, lalu footer.
- Urutan halaman: intro — hero — potret anaglyph — about — daftar work — UIA2023 — lokasi/ketersediaan — footer.

## 3. Warna

- Layar intro hitam dengan teks putih.
- Setelah intro: latar putih dengan teks hitam.
- Foto-foto bergaya anaglyph merah/cyan (efek 3D merah-biru).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sans-serif tipis, huruf kapital semua, ukuran sangat besar untuk headline dan judul work.
- Teks isi memakai huruf sans-serif kapital kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat.
- Potret anaglyph layar penuh dengan frame bersarang di dalamnya.
- Daftar work: satu judul besar per layar, berganti saat scroll.
- Image spread UIA2023 melebar penuh.
- Footer dengan nama besar di bawah.

## 6. Komponen

- Tautan "GET IN TOUCH" di kanan atas.
- Potret anaglyph dengan frame bersarang.
- Daftar work (10 judul + tahun).
- Kartu gambar UIA2023.
- Footer dengan tautan "MAIL • TWITTER • LINKEDIN".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Intro: "HELLO" (kiri bawah) / "WORLD" (kanan atas)
- Hero: "CREATIVE FRONTEND DEVELOPMENT" / "Iris Lindholm Plus" / "GET IN TOUCH"
- About: "I'VE SPENT THE LAST 7+ YEARS BUILDING WEBSITES AND HONING MY CRAFT TO A POINT WHERE ALL THAT MATTERS IS IMAGINATION, CREATIVITY AND SOLVING THE PROBLEM THAT YOUR BUSINESS OR USERS FACE. MY FOCUS IS ALWAYS ON MODULARITY, BEAUTIFUL DESIGN AND SMOOTH COLLABORATION."
- Daftar work:
  - "EVERLAND 2021"
  - "GREEN MEADOW 2020"
  - "HONEYTRAP 2020"
  - "DDD 2020"
  - "APOLLOBAR 2020"
  - "AWAY KIT 2020"
  - "ANONYBIT 2020"
  - "UIA2023 2019"
  - "UZENERGY 2019"
  - "MOBILEPAY 2017"
- Di dalam gambar UIA2023: "A GLOBAL MOVEMENT AROUND SUSTAINABLE ARCHITECTURE"
- Lokasi/ketersediaan: "CURRENTLY BASED IN DENMARK. I WORK WITH AGENCIES, COMPANIES AND PEOPLE ALL OVER THE WORLD, CREATING RICH EXPERIENCES USING THE BASIC BUILDING BLOCKS OF THE WWW." / "AVAILABLE FOR WORK: NOV, 2026"
- Footer: "Iris Lindholm Plus" / "MAIL • TWITTER • LINKEDIN" / "2026 ALL RIGHTS RESERVED"

## 8. Animasi

- Load intro: layar hitam "HELLO" kiri-bawah dan "WORLD" kanan-atas terpotong/bergerak, lalu invert ke hero putih; terjadi di kedua load.
- Scroll: layer portrait anaglyph dan frame bersarang bergeser, judul work miring/skew saat lewat.
- Custom cursor: disc hitam dengan pusat putih mengikuti pointer di atas judul dan foto.
- Hover 2× pada "GREEN MEADOW": tidak ada perubahan terlihat di screenshot (judul tetap hitam di atas putih).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load intro — layar hitam "HELLO"/"WORLD" lalu invert ke hero putih | Terverifikasi | moveUp 0.85s cubic-bezier(.455,.03,.515,.955) delay 0.45s (masuk); keluar moveUpOver 0.45s; overlay fade 0.75s | Terjadi di kedua load; class loading terverifikasi dipakai di HTML |
| 2 | Scroll — layer portrait anaglyph + frame bersarang bergeser, judul work miring/skew saat lewat | Terverifikasi | tidak tercatat | revealLines .8s + stagger .1s adalah kandidat judul reveal, BUKAN tilt/skew/layer shift — tidak dipakai untuk baris ini |
| 3 | Custom cursor — disc hitam + pusat putih mengikuti pointer | Terverifikasi | 0.35s ease-in-out | `.cursor__ring` dan `.cursor__dot` masing-masing `transition: all .35s ease-in-out` |
| 4 | Hover — "GREEN MEADOW" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat; 0 class `hover:*` dipakai di atribut class homepage |

Terverifikasi: 3 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- "GREEN MEADOW" membuka https://irislindholmplus.example — halaman itu menampilkan Chrome privacy error dan TIDAK dilanjutkan: "Your connection is not private" / "Attackers might be trying to steal your information from gmeadow.com" / "NET::ERR_CERT_COMMON_NAME_INVALID".
- Halaman kedua ini TIDAK dibangun di build (eksternal, tidak pernah tampil); hanya didokumentasikan di sini.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Foto anaglyph merah/cyan dibangun sesuai terlihat: di build memakai dua lapisan placeholder berlabel yang digeser (lapisan merah dan lapisan cyan) — stand-in visual, bukan foto asli.
- Teks gambar UIA2023 "A GLOBAL MOVEMENT AROUND SUSTAINABLE ARCHITECTURE" adalah teks gambar (preseden tipografi grafis) — dibangun sebagai teks di dalam kartu gambar di build, dicatat di sini.
- Judul work yang miring/skew saat scroll di build diimplementasikan sebagai perubahan skew mengikuti posisi scroll, tanpa durasi (durasi baris 2 "tidak tercatat" di §8A). Tidak ada transisi berdurasi yang dipakai untuk efek scroll ini.
- Teks "HELLO" dan "WORLD" tidak ada di HTML mentah (dirender JS Gatsby bundle); teks itu dikutip dari screenshot, bukan dari HTML.
- Utilitas Tailwind di CSS (animate-spin 1s, duration-*, delay-*, ease-*, hover:*) semuanya 0 dipakai di atribut class homepage — tidak ada satu pun yang dipetakan ke §8A.
- Tidak ada kontradiksi internal yang tercatat antara laporan observasi dan inspeksi terminal untuk situs ini.
- Foto-foto di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.

## 12. Yang TIDAK direplika / tidak teramati

- Isi situs gmeadow.com (halaman kedua): tidak pernah tampil karena Chrome privacy error — tidak dibangun.
- Detail isi tiap proyek work (di balik judul daftar): tidak ada halaman proyek yang dibuka dalam sesi ini — tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
