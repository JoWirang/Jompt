# Spesifikasi Replika 1:1 — Atelier Nord Studio (ateliernordstudio.example)

- **URL:** https://ateliernordstudio.example
- **JENIS SITUS:** Portofolio studio desain (code-driven design studio)
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03 (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Atelier Nord Studio
- URL: https://ateliernordstudio.example
- Jenis situs: Portofolio studio desain (code-driven design studio, Port Ellery & Valmarin)
- Tanggal observasi: 27 Nov 2026
- Page title homepage: tidak tercatat di laporan inspeksi.
- Page title halaman kedua: "Atelier Nord Studio — Contact".

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://ateliernordstudio.example)
- Halaman kedua: Contact (https://ateliernordstudio.example) — dicapai lewat klik di area header; klik yang ditujukan ke "PROJECTS" mendarat di Contact, dan itu dicatat apa adanya (bukan perilaku situs yang disengaja).
- Tautan "ABOUT" dan "PROJECTS": BELUM TERAMATI (tidak berhasil dibuka sebagai halaman terpisah dalam sesi ini).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar hitam dengan teks abu-abu pucat dan putih.
- Aksen: peta dunia piksel merah-hijau, panel halftone titik hitam-putih, kartu putih dengan huruf hitam kecil, titik-titik warna kecil yang redup.
- Teks: putih dan abu-abu pucat; judul sangat besar, tebal, huruf kapital, huruf-huruf berjarak satu per satu.
- Teks badan: sangat kecil, polos, mirip monospace.

## 4. TIPOGRAFI

(described, no hex published — tidak ada nama font yang dipublikasikan)

- Judul: sangat besar, tebal, huruf kapital semua, huruf-huruf dipisah spasi satu per satu (misalnya "K V T F e s t i v a l").
- Teks badan: sangat kecil, polos, mirip monospace.
- Kata-kata hero dibuat dari bentuk pill dan bar abu-abu besar.
- Teks kapital ditulis literal huruf besar di HTML — JANGAN pakai CSS text-transform.

## 5. LAYOUT UMUM

- Latar hitam penuh; kolase panel generatif (peta piksel, halftone, kartu putih) tersebar di halaman.
- Header: "Atelier Nord Studio" di kiri, jam "VAL(NM) 0721" dan "PEL(NM) 0621" di tengah, tautan "ABOUT", "PROJECTS", "CONTACT" di kanan.
- Hero: kata-kata dari bentuk pill/bar abu-abu besar; judul "Generative Code Explorations"; "Code-Driven Design Studio Between Port Ellery & Valmarin (Read More)"; "ON COMPUTATION AS A WAY OF THINKING".
- Section proyek: "Selected Projects View All (5)" dengan tiga tautan proyek (01)–(03).
- Section awards: tabel "Project" / "Organization" / "Awards" / "Year" (10 baris).
- Footer: tautan "INSTAGRAM", "BEHANCE", "hello@ateliernordstudio.example", "PRIVACY", "STUDIO SOUNDS /" — muncul dua kali.
- Dialog cookie tampil di kanan bawah (tidak diklik).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://ateliernordstudio.example)

1. Header: "Atelier Nord Studio", "VAL(NM) 0721", "PEL(NM) 0621", "ABOUT", "PROJECTS", "CONTACT".
2. Hero: "Generative Code Explorations", "Code-Driven Design Studio Between Port Ellery & Valmarin (Read More)", "ON COMPUTATION AS A WAY OF THINKING".
3. Teks badan (terpotong — lihat §7.2).
4. "Selected Projects View All (5)" — proyek (01) KVT Festival, (02) Sela Moro, (03) Lumo World.
5. "MADE WITH CARE AND A LOT OF CODE".
6. "Awards & Achievements" — tabel 10 baris.
7. "GOOD WORK TENDS TO GET NOTICED".
8. Footer: "INSTAGRAM", "BEHANCE", "hello@ateliernordstudio.example", "PRIVACY", "STUDIO SOUNDS /" (dua kali).
9. Kata-kata tersebar: "Constraints", "Are", "Integral", "To", "Its", "Structure".

### Contact (https://ateliernordstudio.example)

1. Header dengan jam "VAL(NM) 0720", "PEL(NM) 0620".
2. Judul raksasa "hello @ateliernordstudio .studio" (karakter berjarak lebar, huruf "h e l l o" di baris terpisah).
3. "VALMARIN", "Elaia, Harbor 45, Valmarin 000 00, Northmere".
4. "PORT ELLERY", "Canalside 420, Port Ellery 0000 AA, Northmere".
5. "hello@ateliernordstudio.example", "INSTAGRAM", "BEHANCE", "PRIVACY", "STUDIO SOUNDS /".
6. Form kecil (tidak diisi; label field tidak tercatat).

## 7. PER SECTION

### 7.1 Loading (load 2×)

- Load pertama: layar hitam dengan navigasi dan judul ada di dokumen tapi tidak terlihat di layar; halaman baru bisa dibaca setelah kira-kira 10 menit di latar belakang, mirip situs No. 218.
- Reload juga lambat dirender.
- Tidak ada teks loader atau persentase yang terlihat di sesi ini.
- Bukan blokir bot — tidak ada captcha atau layar login.
- Build TIDAK BOLEH meniru loading 10 menit — percepat wajar (lihat laporan beda).

### 7.2 Homepage — teks verbatim (urut atas ke bawah)

- Header: "Atelier Nord Studio", "VAL(NM) 0721", "PEL(NM) 0621" (jam di layar kemudian menampilkan "07 21" dan "06 21" dengan spasi, bukan digit rapat seperti di dokumen), "ABOUT", "PROJECTS", "CONTACT".
- "Generative Code Explorations".
- "Code-Driven Design Studio Between Port Ellery & Valmarin (Read More)".
- "ON COMPUTATION AS A WAY OF THINKING".
- "Selected Projects View All (5)".
- Teks badan, terpotong di tampilan dan dicatat sampai titik potong (JANGAN dilengkapi): "Atelier Nord Studio is a code-driven design studio based between Port Ellery and Valmarin, specializing in digital produ…", "We work at the intersection of design and computation, building websites, digital platforms, and int…", "Form follows process. Every project is a set of conditions released into motion.Code tracing the edg…".
- Tautan proyek:
  - "(01) K V T F e s t i v a l — KVT Festival uses a modular, motion-first identity built around the contrast between Low Tech and Hi… — Viewprojectdetails" (kata "View" dan "project" menyatu di layar).
  - "(02) S e l a M o r o — A poster series for Jazz Cafe Sela Moro, built from the data of the music itself. Each piece is gene… — Viewprojectdetails".
  - "(03) L u m o W o r l d — Lumo World is a digital platform for a Chinese gaming studio working at the intersection of voxel-st… — Viewprojectdetails".
- "MADE WITH CARE AND A LOT OF CODE".
- "Awards & Achievements", dengan heading tabel "Project", "Organization", "Awards", "Year" dan baris:
  - "KVT FESTIVAL — STYLE DESIGN AWARDS — SPECIAL KUDOS AWARD — 2026"
  - "WHO HOLDS THE PRESS — STYLE DESIGN AWARDS — SPECIAL KUDOS AWARDS — 2025"
  - "WE ARE MERIDIAN — EVGE AWARDS — AWARD / BLOGS & PORTALS — 2024"
  - "LUMO — SITEMEDALS — HONORABLE MENTION — 2024"
  - "LUMO — STYLE DESIGN AWARDS — SPECIAL KUDOS AWARD — 2024"
  - "CLIMATE JOURNALISM — SITEMEDALS — HONORABLE MENTION — 2023"
  - "YVAN GRANDET — SITEMEDALS — SITE OF THE DAY — 2022"
  - "YVAN GRANDET — STYLE DESIGN AWARDS — SITE OF THE DAY — 2022"
  - "YVAN GRANDET — STYLE WINNER — SITE OF THE DAY — 2022"
  - "YVAN GRANDET — EVGE AWARDS — MERIT / PORTFOLIOS & PROMOTIONAL WEBSITES — 2022"
- "GOOD WORK TENDS TO GET NOTICED".
- Footer (dua kali): "INSTAGRAM", "BEHANCE", "hello@ateliernordstudio.example", "PRIVACY", "STUDIO SOUNDS /".
- Kata-kata tersebar: "Constraints", "Are", "Integral", "To", "Its", "Structure".
- Kartu putih di kolase menampilkan teks Yunani dan slider berlabel "Distortion Intensity", "Line Height", "Letter Spacing" (teks Yunani tidak dikutip di laporan — lihat §12).
- Dialog cookie tampil di kanan bawah, membaca: "This site uses cookies", "This site uses cookies for essential functionality and analytics. Customize your settings or accept all.", dengan tombol "Accept all", "Reject all", "Manage preferences" — tidak ada yang diklik. Dialog cookie TIDAK direplika sebagai elemen interaktif (lihat §8).

### 7.3 Halaman Contact — teks verbatim

- "VALMARIN".
- "Elaia, Harbor 45, Valmarin 000 00, Northmere".
- "PORT ELLERY".
- "Canalside 420, Port Ellery 0000 AA, Northmere".
- "hello@ateliernordstudio.example".
- "INSTAGRAM", "BEHANCE", "PRIVACY", "STUDIO SOUNDS /".
- "VAL(NM) 0720", "PEL(NM) 0620".
- Judul raksasa, terbelah di layar sebagai "hello @ateliernordstudio .studio" dengan karakter berjarak lebar dan huruf "h e l l o" di baris terpisah.
- Form kecil (tidak diisi; label field tidak tercatat di laporan).

### 7.4 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)

- Homepage menyebut "Selected Projects View All (5)" tetapi hanya tiga proyek, (01) sampai (03), yang tercantum di homepage.
- Tabel awards memakai "SPECIAL KUDOS AWARD" (tunggal) dan "SPECIAL KUDOS AWARDS" (jamak).
- Jam menampilkan "VAL(NM) 0721" / "PEL(NM) 0621" di dokumen tetapi "07 21" / "06 21" di layar, dan halaman Contact menampilkan waktu yang lebih awal "0720" / "0620".

## 8. KOMPONEN & INTERAKSI

- Jam live: "VAL(NM)" (Valmarin) dan "PEL(NM)" (Port Ellery) berdetak nyata — teramati berubah 07:20 ke 07:21 selama observasi.
- Hero: huruf terbentuk dari bentuk pill/bar yang bergeser dan menyusun ulang.
- Panel generatif: titik melayang, pola halftone, distorsi peta piksel.
- Kolase berubah posisi saat scroll. Scroll tidak menggerakkan halaman pada percobaan pertama; setelah kembali dari Contact, tampil bagian kolase yang berbeda dan lebih bawah.
- Dialog cookie: tampil di kanan bawah; tombol "Accept all", "Reject all", "Manage preferences" TIDAK diklik dan TIDAK direplika sebagai kontrol interaktif — teksnya hanya tampil statis di build.
- Form Contact: tidak diisi; label field tidak tercatat — form tidak direplika di build (lihat laporan beda).
- Nav "ABOUT" dan "PROJECTS": BELUM TERAMATI sebagai halaman terpisah (klik yang ditujukan ke "PROJECTS" mendarat di Contact).

### 8A. Tabel per-animasi

| No. | Animasi | Pemicu | Status | Durasi |
| --- | --- | --- | --- | --- |
| 1 | Huruf hero dari bentuk pill/bar bergeser dan menyusun ulang | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Panel generatif: titik melayang, pola halftone, distorsi peta piksel | Otomatis — kolase | Terverifikasi | tidak tercatat |
| 3 | Jam live Valmarin/Port Ellery berdetak (07:20 ke 07:21 teramati) | Otomatis — header | Terverifikasi | tidak tercatat |
| 4 | Kolase berubah posisi saat scroll | Scroll — homepage | Terverifikasi | tidak tercatat |
| 5 | Efek hover pada tautan proyek / elemen | Hover — homepage | BELUM TERAMATI | tidak tercatat |
| 6 | Dialog cookie muncul | Load — kanan bawah | BELUM TERAMATI | tidak tercatat |
| 7 | Transisi klik nav (klik PROJECTS mendarat di Contact) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Pengiriman form Contact | Klik — halaman Contact | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load: layar hitam (lambat di situs asli, ~10 menit di sesi ini); halaman baru bisa dibaca setelah jeda.
2. Hero: huruf dari bentuk pill/bar bergeser dan menyusun ulang; jam live berdetak.
3. Scroll: kolase berubah posisi; panel generatif bergerak (titik melayang, halftone, distorsi peta piksel).
4. Klik "CONTACT" di header: halaman Contact terbuka (judul "hello @ateliernordstudio .studio", alamat Valmarin + Port Ellery).
5. Dialog cookie tampil di kanan bawah sepanjang sesi (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.

## 11. YANG TIDAK ADA

- Tidak ada teks loader atau persentase.
- Tidak ada login, captcha, atau layar blokir.
- Tidak ada proyek (04) dan (05) di homepage meski tertulis "View All (5)".
- Tidak ada halaman ABOUT / PROJECTS terpisah yang berhasil dibuka dalam sesi ini.

## 12. YANG BELUM PASTI

- Judul tab homepage: tidak tercatat di laporan inspeksi.
- Teks Yunani di kartu putih kolase: tidak dikutip di laporan — hanya slider "Distortion Intensity", "Line Height", "Letter Spacing" yang tercatat.
- Label field form Contact: tidak tercatat — form tidak direplika di build.
- Halaman ABOUT dan PROJECTS sebagai halaman terpisah: BELUM TERAMATI.
- Klik yang ditujukan ke "PROJECTS" mendarat di Contact — itu kejadian klik pengamat, bukan perilaku situs yang disengaja; jangan direplika sebagai perilaku situs.
- Durasi persis tiap animasi: tidak tercatat (laporan menulis "not recorded").
- Waktu loading ~10 menit adalah fakta sesi browser ini (tab dibiarkan di latar belakang); reload juga lambat. Bukan blokir bot.
