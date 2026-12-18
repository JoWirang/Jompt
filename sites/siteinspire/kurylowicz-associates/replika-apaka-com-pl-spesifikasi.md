# Spesifikasi Replika 1:1 — Monolith Atelier East (Kuryłowicz + Architekci)

- **URL:** https://monolithateliereast.example (https://monolithateliereast.example)
- **JENIS SITUS:** Situs studio arsitektur — portofolio proyek + berita studio
- **Tanggal observasi:** 28 Nov 2026, ~02:28–02:36 +03 (Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 57 (laporan-inspeksi-batch-57-dps.md) — bagian Site 4 (No. 484)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Monolith Atelier East (Kuryłowicz + Architekci)
- URL: https://monolithateliereast.example (https://monolithateliereast.example)
- Jenis situs: Situs studio arsitektur — portofolio proyek dan berita studio
- Tanggal observasi: 28 Nov 2026
- Judul tab: tidak tercatat di laporan
- Kedua load berhasil; tidak ada error; tidak ada form yang diisi; tidak ada login yang dicoba.

## 2. PETA SITUS

- Homepage: https://monolithateliereast.example
- Halaman kedua yang dibuka: Studio / O nas — https://monolithateliereast.example (teks kunci dicatat di §7.6)
- Navigasi header: "Kuryłowicz + Architekci" (logo), "Projekty", "Studio", "Kontakt", "English" (abu-abu), ikon kaca pembesar.
- Tidak ada halaman lain yang dibuka saat observasi.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar krem pucat (pale cream) di seluruh homepage.
- Teks dan header hitam.
- Foto hero: gedung universitas kaca saat senja dengan lantai dasar menyala kuning.
- Tombol "ZOBACZ WIĘCEJ": pil hitam dengan teks putih.
- Footer: hitam dengan teks putih.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero besar, bergaya sans.
- Judul proyek dan judul berita bergaya sans, ukuran sedang.
- Teks isi dan footer lebih kecil, bergaya sans.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header atas: "Kuryłowicz + Architekci" di kiri, navigasi "Projekty / Studio / Kontakt / English" dan ikon kaca pembesar di kanan.
- Hero: foto full-screen gedung universitas saat senja, headline, caption, dan tombol pil hitam "ZOBACZ WIĘCEJ".
- Grid proyek: dua kolom, 6 proyek, masing-masing foto + nama klien / nama proyek / kategori.
- Carousel berita "Nowości": kartu-kartu berita horizontal, masing-masing judul + tanggal.
- Footer hitam dengan empat kolom (PROJEKTY / STUDIO / NOWOŚCI / KONTAKT) dan "Copyright 2025 Monolith Atelier East".
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan observasi browser (nilai terukur terminal ada di section INSPEKSI TERMINAL pada prompt.md).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://monolithateliereast.example)
1. Header — "Kuryłowicz + Architekci", "Projekty", "Studio", "Kontakt", "English", ikon kaca pembesar
2. Hero — foto gedung universitas saat senja, "Tworzymy architekturę kontekstów", caption, tombol "ZOBACZ WIĘCEJ"
3. Grid proyek — 6 proyek (dua kolom)
4. Carousel berita "Nowości" — 4 kartu berita teramati penuh
5. Footer hitam — PROJEKTY / STUDIO / NOWOŚCI / KONTAKT, "Copyright 2025 Monolith Atelier East"

### Halaman kedua — Studio / O nas (https://monolithateliereast.example)
- Sub-navigasi "O nas / Zespół / Nagrody / Nowości / Fundacja / Praca", heading "O nas", foto gedung kantor dengan caption "Otwarcie siedziby K&A / 1998", teks pembuka (lihat §7.6).

## 7. PER SECTION

### 7.1 Header
- Logo: "Kuryłowicz + Architekci" di kiri atas.
- Navigasi: "Projekty", "Studio", "Kontakt", "English" (warna abu-abu).
- Ikon kaca pembesar di kanan atas.
- Perilaku klik ikon kaca pembesar tidak teramati (tidak diklik saat observasi).

### 7.2 Hero
- Foto: gedung universitas kaca saat senja dengan lantai dasar menyala kuning.
- Headline: "Tworzymy architekturę kontekstów".
- Caption: "Uniwersytet Warszawski / Wydział Lingwistyki Stosowanej i Neofilologii".
- Tombol pil hitam: "ZOBACZ WIĘCEJ".
- Perilaku klik tombol "ZOBACZ WIĘCEJ" tidak teramati (tidak diklik saat observasi).
- Saat load: layar pucat dengan tanda loading hitam kecil beranimasi di tengah, lalu hero fade-in (lihat §8A).

### 7.3 Grid proyek — 6 proyek
Proyek dalam urutan tampil, masing-masing nama klien / nama proyek / kategori:

| No. | Klien | Proyek | Kategori |
| --- | --- | --- | --- |
| 1 | Echo Investment | Q22 | Biurowe, Wybrane |
| 2 | Miasto Wrocław | Narodowe Forum Muzyki | Konkursowe, Publiczne |
| 3 | BUDLEX | Apartamenty Naturia | Mieszkalne |
| 4 | Komisja Europejska | Project Loi 130 | Biurowe, Konkursowe, Publiczne, Wybrane |
| 5 | Marvipol | Prosta Tower | Biurowe, Wybrane |
| 6 | Wolf Immobilien Polen | Wolf Bracka | Handlowe, Wybrane |

- Setiap proyek memakai foto sebagai gambar utama (foto tidak dideskripsikan satu per satu di laporan).
- Hover pada tile proyek (2×): tidak ada perubahan yang terlihat di screenshot.
- Gambar proyek fade-in saat memasuki viewport ketika di-scroll (lihat §8A).

### 7.4 Carousel berita "Nowości" — 4 kartu teramati penuh
Kartu dalam urutan tampil, masing-masing judul + tanggal:

| No. | Judul | Tanggal |
| --- | --- | --- |
| 1 | Stegny - III nagroda w konkursie | lipiec 2025 |
| 2 | Polski Herkules 20-lecia Polski w Unii Europejskiej! | marzec 2025 |
| 3 | Honorowa Nagroda SARP 2021 | październik 2021 |
| 4 | Mieszkanie Plus w Katowicach z pozwoleniem na budowę | lipiec 2021 |

- Kartu berita kelima terpotong di tepi kanan ("Światowy Festiwal Archi… 2019", grudzień 2019) — tidak teramati penuh, dicatat di §12 saja, jangan dilengkapi.
- Hover pada kartu berita (2×): tidak ada perubahan yang terlihat di screenshot.

### 7.5 Footer (hitam)
- Kolom PROJEKTY: "wybrane", "biurowe", "domy", "edukacja", "handlowe", "hotele", "infrastruktura", "konkursowe", "mieszkalne", "przemysłowe", "publiczne", "sport", "urbanistyka", "wszystkie".
- Kolom STUDIO: "o nas", "zespół", "nagrody", "praca", "fundacja".
- Kolom NOWOŚCI: "publikacje", "aktualności", "facebook", "instagram", "linkedIn".
- Kolom KONTAKT — Warszawa: "hello@monolithateliereast.example", "ul. Berezyńska 25", "03-908 Warszawa", "Tel. +48 22 616 37 98", "Fax +48 22 616 37 99".
- Kolom KONTAKT — Wrocław: "hello@monolithateliereast.example", "ul. Madalińskiego 17/36", "50-443 Wrocław", "Tel. +48 667 232 475".
- "Copyright 2025 Monolith Atelier East".
- Baris "Strona używa cookies." hanya muncul di footer — itu copy halaman, bukan banner; dicatat di §12, bukan dibangun sebagai banner.

### 7.6 Halaman kedua — Studio / O nas
- Sub-navigasi: "O nas", "Zespół", "Nagrody", "Nowości", "Fundacja", "Praca".
- Heading: "O nas".
- Foto gedung kantor dengan caption: "Otwarcie siedziby K&A / 1998".
- Teks pembuka: "Architektura jest dyscypliną angażującą wiedzę, wyobraźnię, fantazję, światopogląd ludzi, którzy ją tworzą."
- Halaman pertama menampilkan hanya header dan loading bar sebelum konten ter-render.
- Paragraf isi dan section tim/penghargaan di bawah fold tidak terbaca di screenshot dan dicatat di §12.

## 8. KOMPONEN & INTERAKSI

- Loading mark: layar pucat dengan tanda loading hitam kecil beranimasi di tengah sebelum hero tampil (juga di halaman Studio: hanya header dan loading bar sebelum render).
- Hero fade-in saat load: foto hero dan headline muncul dari layar pucat.
- Scroll: gambar proyek fade-in saat memasuki viewport.
- Hover tile proyek dan kartu berita (2× masing-masing): tidak ada perubahan yang terlihat.
- Ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ": tidak diklik saat observasi; perilakunya tidak teramati.
- Tidak ada cookie modal dan tidak ada age gate yang teramati.
- Tidak ada form yang diisi; tidak ada login yang dicoba.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Loading mark — bar hitam beranimasi di tengah layar pucat saat load | Page load — tengah layar | BELUM TERAMATI | tidak tercatat |
| 2 | Hero fade-in — foto hero dan headline muncul dari layar pucat saat load | Page load — hero | Terverifikasi | tidak tercatat |
| 3 | Gambar proyek fade-in saat memasuki viewport ketika di-scroll | Scroll — grid proyek | Terverifikasi | 0.8s cubic-bezier(.39,.575,.565,1) |

Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. ALUR

- Load → layar pucat dengan tanda loading hitam kecil di tengah → hero fade-in ("Tworzymy architekturę kontekstów" + caption + "ZOBACZ WIĘCEJ") → scroll ke bawah: grid 6 proyek (gambar fade-in saat memasuki viewport) → carousel berita "Nowości" (4 kartu) → footer hitam.
- Klik "Studio": halaman O nas (sub-navigasi "O nas / Zespół / Nagrody / Nowości / Fundacja / Praca", heading "O nas", foto "Otwarcie siedziby K&A / 1998", teks pembuka).
- Hover tile proyek dan kartu berita: tidak ada perubahan yang terlihat.
- Ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ": tidak diklik saat observasi.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; ukuran viewport tidak tercatat di laporan; tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie modal dan tidak ada age gate yang teramati.
- Tidak ada headline lain di hero selain "Tworzymy architekturę kontekstów".
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Nilai stand-in di build (diungkap di sini dan di laporan-beda; §8A tetap "tidak tercatat" untuk yang bersangkutan): hero fade-in di build memakai durasi placeholder 1s (durasi asli tidak tercatat — terminal tidak punya aturan fade khusus hero; curtain .51s adalah transisi halaman, bukan fade hero). Fade-in scroll di build memakai nilai terukur terminal 0.8s cubic-bezier(.39,.575,.565,1).

## 12. YANG BELUM PASTI

- Kartu berita kelima terpotong di tepi kanan ("Światowy Festiwal Archi… 2019", grudzień 2019) — judul tidak teramati penuh; jangan dilengkapi.
- Baris footer "Strona używa cookies." — copy footer, bukan banner cookie; jangan dibangun sebagai banner.
- Paragraf isi dan section tim/penghargaan halaman O nas di bawah fold — tidak terbaca di screenshot.
- Foto masing-masing proyek tidak dideskripsikan satu per satu di laporan.
- Perilaku klik ikon kaca pembesar dan tombol "ZOBACZ WIĘCEJ" — tidak diuji saat observasi; jangan ditebak.
- Durasi / easing hero fade-in: tidak tercatat (tidak ada aturan fade khusus hero di CSS terminal).
- Loading mark (bar hitam 1s infinite di terminal) adalah indikator loading, BUKAN animasi §8A — durasinya tidak diisi ke §8A.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan observasi browser (nilai terukur terminal ada di section INSPEKSI TERMINAL pada prompt.md).
- Kontradiksi internal: tidak ada yang tercatat di laporan.
