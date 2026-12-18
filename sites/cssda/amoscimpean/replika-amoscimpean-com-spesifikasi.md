# Spesifikasi Replika 1:1 — Oakhaven Studio Works — https://oakhavenstudioworks.example

Gabungan No. 629 (DPS batch 86, CSSDA; DPS #429). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), di-scroll atas-bawah, hover 2×, halaman kedua /work. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner terlihat. Observasi PARTIAL: section case-study CRÈME, VEXA, Pantera, Euro Motorwerk, TenGlow dan Amara tidak tertangkap satu-satu karena lompatan scroll besar.

## 1. Identitas

- Nama situs: Oakhaven Studio Works
- URL: https://oakhavenstudioworks.example
- Jenis: portofolio desainer satu halaman panjang dengan halaman kedua /work.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Header atas, hero dengan monogram "A" besar dan H1, daftar "Selected projects", kolase case-study (Quartz Imaging terlihat lengkap), section kontak ("Taking on new projects"), footer bar.
- Halaman scroll-driven dengan section panjang yang di-pin, sehingga satu scroll bergerak jauh sekaligus.
- Urutan halaman: header — hero — "Selected projects" — kolase case-study — kontak — footer bar.

## 3. Warna

- Latar hitam dengan teks putih di sebagian besar halaman; panel putih untuk kolase case-study.
- Monogram "A" besar berwarna biru terang di hero.
- Kolase case-study berlatar putih dengan band abu-abu di sisi yang menyusut saat kolase mengembang.
- Frame transisi putih dengan bar hitam di sisi saat scroll balik.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks isi memakai huruf sans-serif polos; heading besar memakai huruf serif.
- Monogram "A" besar di hero.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh, halaman panjang dengan section yang di-pin.
- Header satu baris di atas: nama kiri, "Oakhaven Studio Works Design Oakhaven Studio Works" tengah, navigasi kanan.
- Hero: monogram "A" besar dan H1, dengan tombol "More about me".
- Kolase case-study mengembang ke full-width saat masuk viewport, band abu-abu di sisi menyusut.
- Footer bar satu baris di bawah.

## 6. Komponen

- Header: "Oakhaven Studio Works", "Oakhaven Studio Works Design Oakhaven Studio Works", "Work, About, Moodboard, Contact".
- Hero: monogram "A" biru terang besar, H1, tombol "More about me".
- "Selected projects": daftar "Quartz Imaging", "CRÈME", "VEXA", "Pantera", "Euro Motorwerk", "TenGlow", "Amara".
- Kolase Quartz Imaging: teks "TRACKING", "QUARTZ SAT-2 TWIN GLASS", "BEYOND OBSERVATION", "QUARTZ IMAGING®", dan kartu melayang "Quartz Imaging / Website, 2026" dengan tombol "View".
- Kontak: "Taking on new projects", kolom "Write to Oakhaven Studio Works" dengan tombol "Send", "hello@oakhavenstudioworks.example", "Instagram", "LinkedIn", "X", "Read.cv".
- Footer bar: "Designed & Built in Framer.", "Open for new enquiries", jam live "Valmara 06:40" (kemudian 06:41, lalu 06:43), tombol "Style".
- Area "Style" di bawah: kolom karakter "a" kecil yang tujuannya tidak terbaca (lihat §12).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Oakhaven Studio Works" / "Oakhaven Studio Works Design Oakhaven Studio Works" / "Work, About, Moodboard, Contact"
- H1: "Designer working at the intersection of design and technology, crafting brands and products that last."
- Hero: "More about me"
- "Selected projects" list: "Quartz Imaging" / "CRÈME" / "VEXA" / "Pantera" / "Euro Motorwerk" / "TenGlow" / "Amara"
- Kolase Quartz Imaging: "TRACKING" / "QUARTZ SAT-2 TWIN GLASS" / "BEYOND OBSERVATION" / "QUARTZ IMAGING®" / kartu melayang "Quartz Imaging / Website, 2026" / tombol "View"
- Kontak: "Taking on new projects" / "Write to Oakhaven Studio Works" / "Send" / "hello@oakhavenstudioworks.example" / "Instagram" / "LinkedIn" / "X" / "Read.cv"
- Footer: "Designed & Built in Framer. Typeset in Bureau Serif by an independent foundry" / "Open for new enquiries" / "Valmara 06:40" (lalu 06:41, lalu 06:43)

## 8. Animasi

- Kolase case-study mengembang ke full-width saat masuk viewport, band abu-abu di sisi menyusut.
- Scroll balik melewati frame transisi: panel sebagian besar kosong berwarna putih dengan bar hitam di sisi, teks header hitam, "De…" terpotong di kiri bawah dan "Valmara 06:43" di kanan, dengan dot hitam kecil di tengah — frame transisi antara bagian hitam dan putih halaman.
- Hover 1 — "More about me": tidak ada perubahan terlihat di screenshot — pill abu-abu gelap tetap sama.
- Hover 2 — "Work" di header: tidak ada perubahan terlihat di screenshot.
- Jam live footer berubah 06:40 → 06:41 → 06:43 antar tampilan.
- Tidak ada video bergerak yang terlihat di screenshot; case-study tampil sebagai gambar diam.

### 8A. Daftar per-animasi

1. Scroll — kolase case-study — mengembang full-width saat scroll, band abu-abu menyusut — Terverifikasi — tidak tercatat — Kolase Quartz Imaging mengembang saat masuk viewport; band abu-abu di sisi menyusut
2. Scroll — frame transisi halaman — hitam→putih saat scroll balik — Terverifikasi — tidak tercatat — Panel putih dengan bar hitam di sisi, header hitam, "De…" terpotong di kiri bawah, "Valmara 06:43" di kanan, dot hitam kecil di tengah
3. Hover — "More about me" — BELUM — tidak tercatat — Tanpa perubahan terlihat; pill abu-abu gelap tetap sama
4. Hover — header — "Work" — BELUM — tidak tercatat — Tanpa perubahan terlihat
5. Load — footer — jam live "Valmara 06:40" → 06:41 → 06:43 — Terverifikasi — 1 menit (interval jam JS, dari observasi — bukan fill terminal) — Jam berdetak per menit; nilai 06:40 / 06:41 / 06:43 antar tampilan

Terverifikasi: 3 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- /work — https://oakhavenstudioworks.example
- Heading "Work", header "Oakhaven Studio Works", "Oakhaven Studio Works Design Oakhaven Studio Works", "Work, About, Moodboard, Contact".
- Grid gambar case-study tanpa caption yang terbaca pada ukuran itu: satelit di atas Bumi, laptop menampilkan "6.080 €" dan "+3.200 €", bagian depan sedan Jerman biru dengan pelat nomor "AB12CDE", monitor menampilkan molekul dengan "Power needs precision", dan laptop di atas kursi pink menampilkan "Polish Removal", "Cuticle Care", "Filing", "Color", "Top Coat".
- Toggle "Grid" / "List" di tengah bawah dengan tombol "+" dan "Filter" di kanan bawah.
- Halaman /work ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Work" membuka view /work; klik "Oakhaven Studio Works" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: section case-study CRÈME, VEXA, Pantera, Euro Motorwerk, TenGlow dan Amara TIDAK tertangkap satu-satu (lompatan scroll besar) — hanya nama mereka di daftar "Selected projects" dan kolase Quartz Imaging yang lengkap → sisanya §12.
- Kolase mengembang full-width saat scroll + transisi hitam→putih (§8A baris 1–2, Terverifikasi, "tidak tercatat"): dibangun sebagai gerak scroll-linked di build; TIDAK ada stand-in durasi untuk situs ini — perubahan terjadi saat scroll, tanpa durasi yang dikarang.
- Jam footer live (§8A baris 5, Terverifikasi): dibangun sebagai jam JS nyata di build yang berdetak tiap 60 detik (1 menit) dan menampilkan waktu Valmara saat ini; nilai teramati 06:40 / 06:41 / 06:43 antar tampilan dicatat di sini.
- Area "Style" bawah: kolom karakter "a" kecil yang tujuannya tidak terbaca → §12.
- Tidak ada cookie banner di situs ini.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Section case-study CRÈME, VEXA, Pantera, Euro Motorwerk, TenGlow dan Amara — tidak tertangkap satu-satu di screenshot — tidak dibangun; hanya nama mereka di daftar "Selected projects" yang dibangun.
- Area "Style" bawah: kolom karakter "a" kecil — tujuannya tidak terbaca di screenshot — tidak dibangun sebagai fungsi apa pun.
- Teks footer bar yang terpotong di tepi kiri pada satu posisi scroll ("De…") — posisi scroll sesaat, bukan konten tetap — teks footer dibangun lengkap ("Designed & Built in Framer.").
- Tidak ada banner cookie/privacy di situs ini.
