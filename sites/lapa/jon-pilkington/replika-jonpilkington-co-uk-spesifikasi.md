# Spesifikasi Replika 1:1 — Nolan Reyes Nine — https://nolanreyesnine.example

Gabungan No. 855 (DPS batch 131, Lapa; DPS #655). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), klik "ENTER" pada start gate, halaman kedua /about. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. PENUH. Tidak ada modal cookie yang terlihat.

## 1. Ringkasan

- Nama situs: Nolan Reyes Nine
- URL: https://nolanreyesnine.example (https://nolanreyesnine.example dialihkan ke www)
- Jenis: situs portofolio seniman/pelukis — grid karya seni dengan harga edisi, plus halaman About.
- Bahasa: Inggris.
- Start gate milik situs sendiri ("Nolan Reyes Nine" + "ENTER"), BUKAN cookie/login.

## 2. Struktur

- View pertama: start gate.
- Homepage: marquee pengumuman — header — grid karya staggered — tombol "REFRESH" — footer.
- Halaman kedua: About (view kedua).
- Urutan homepage: marquee — header — grid karya — "REFRESH" — footer.

## 3. Warna & Tipografi

- Latar krem; teks hitam bergaya mesin ketik huruf kapital untuk caption dan navigasi; huruf tulisan tangan untuk nama dan "ABOUT" raksasa; footer hijau zaitun pucat dengan nama putih tulisan tangan raksasa.
- Gambar artwork lazy-load: kotak krem kosong dulu, me-render setelah scroll/tunggu.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- "Nolan Reyes Nine" kiri; navigasi "WORK ABOUT COLLABORATIONS | STUDIO CONTACT"; kotak "EDITIONS"; "CART (0)" kanan.
- Header sticky — saat scroll di halaman About, header menumpuk atas teks paragraf.
- Hover "WORK": tidak ada perubahan terlihat. Hover "EDITIONS": garis coret muncul seketika (instant swap).

## 5. Hero

- Hero = marquee pengumuman di atas header + grid karya staggered.
- Marquee: teks berjalan horizontal kontinu ke kiri.
- Start gate mendahului homepage: layar abu hangat polos dengan tulisan tangan "Nolan Reyes Nine" dan "ENTER" (foto latar masih loading pada load pertama; foto studio pada load ke-2). Klik "ENTER" membuka homepage.

## 6. Section demi section

- Marquee: "(A NOD TO MO) Nolan Reyes Nine X CAFE ROYAL BOOKS X CLIFF STUDIO : AVAILABLE HERE • STUDIO ON THE GO (A NOD TO MO) Nolan Reyes Nine X CAFE ROYAL BOOKS X CLIFF STUDIO : AVAILABLE HERE • STUD…" (terpotong apa adanya).
- Header: seperti §4.
- Grid karya (staggered): kartu-kartu artwork dengan placeholder gambar krem (lazy-load) + caption:
  - "EDIT GLASSWARE 09.25" — "SOLD OUT" — "€50.00" (dicoret) — "LIMITED EDITION (50)"
  - "B93 X Nolan Reyes Nine LIMITED EDITION KIT 23/24" — "11.23"
  - "THE BEAUTIFUL GAME (ETERNAL POSE)" — "2020"
  - "ANOTHER ASPECT" — "08.20"
  - "TACTUS X Nolan Reyes Nine" — "EDITION OF 15" — "€1,245.00"
  - "UNTITLED PAPER XVIII" — "2025"
  - (judul tidak terbaca) — "2021"
- "REFRESH": tombol di bawah grid.
- Footer: nama raksasa "Nolan Reyes Nine" tulisan tangan putih di latar hijau zaitun pucat; tautan "WORK / ABOUT / COLLABORATIONS / STUDIO / CONTACT", "INSTAGRAM", "TERMS & CONDITIONS", "DELIVERY", "SITE BY CLIFF STUDIO".
- About (view kedua): fakta bio + paragraf pembuka + paragraf lanjutan saat scroll; daftar exhibitions TIDAK tertangkap.

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Gate: "Nolan Reyes Nine" / "ENTER"
- Marquee: "(A NOD TO MO) Nolan Reyes Nine X CAFE ROYAL BOOKS X CLIFF STUDIO : AVAILABLE HERE • STUDIO ON THE GO (A NOD TO MO) Nolan Reyes Nine X CAFE ROYAL BOOKS X CLIFF STUDIO : AVAILABLE HERE • STUD…"
- Header: "Nolan Reyes Nine" / "WORK" / "ABOUT" / "COLLABORATIONS" / "STUDIO" / "CONTACT" / "EDITIONS" / "CART (0)"
- Grid: "EDIT GLASSWARE 09.25" / "SOLD OUT" / "€50.00" (dicoret) / "LIMITED EDITION (50)" / "B93 X Nolan Reyes Nine LIMITED EDITION KIT 23/24" / "11.23" / "THE BEAUTIFUL GAME (ETERNAL POSE)" / "2020" / "ANOTHER ASPECT" / "08.20" / "TACTUS X Nolan Reyes Nine" / "EDITION OF 15" / "€1,245.00" / "UNTITLED PAPER XVIII" / "2025" / "2021" (judul di atas tahun ini tidak terbaca)
- "REFRESH"
- Footer: "WORK" / "ABOUT" / "COLLABORATIONS" / "STUDIO" / "CONTACT" / "INSTAGRAM" / "TERMS & CONDITIONS" / "DELIVERY" / "SITE BY CLIFF STUDIO" / "Nolan Reyes Nine"
- About: "BORN." / "1990" / "LIVES & WORKS" / "COPENHAGEN, DENMARK" / "EDUCATION" / "MASTER OF FINE ART" / "2012–13" / "CHELSEA COLLEGE OF ART & DESIGN" / "BACHELOR OF FINE ART" / "2008–11" / "UNIVERSITY OF CENTRAL LANCASHIRE" / "ABOUT" / "Jon's work is an exploration of process based figuration within painting, focusing on how loosely figuration can be defined. The work seeks to question where the boundary lies between the abstract and the figurative and how that can shift through process and perception. Jon's work embraces and emphasises the acts of destruction and reconstruction, exploring the tension between temporality and permanence. There is an exploration of the domestic and often overlooked, focusing on subtle everyday elements and occurrences that often go" (terpotong di tepi bawah screenshot) / "unnoticed, whilst also highlighting the importance of a painting's self-referential history and how each layer, decision, and revision contributes to its context."

## 8. Animasi & Interaksi

- Marquee atas: scroll horizontal kontinu ke kiri (Terverifikasi, 20 detik).
- Hover "EDITIONS": garis coret muncul seketika, tanpa gerak (BELUM).
- Hover "WORK": tidak ada perubahan terlihat (BELUM).
- Masuk lewat gate: instant reveal, tanpa gerak (BELUM).
- Lazy-load gambar artwork: loading, kotak krem kosong dulu (BELUM).
- Sticky header menumpuk atas teks paragraf saat scroll (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis saat load | Marquee pengumuman atas | Scroll horizontal kontinu ke kiri | Terverifikasi | 20 detik (linear, infinite, arah normal; pause saat hover) | FILL terminal: durasi 20 detik, linear, infinite, arah normal, translate(-100% − 1ch) per putaran; pause saat hover; tinggi strip 40px |
| 2 | Hover | "EDITIONS" (kotak header) | Garis coret muncul melalui kata | BELUM | tidak tercatat | Instant swap, tanpa gerak; terminal: line-through pada hover tanpa nilai durasi |
| 3 | Hover | "WORK" (navigasi) | Perubahan apa pun | BELUM | tidak tercatat | Tidak ada perubahan terlihat; nilai color 0,3 detik pada header ada di CSS tapi baris BELUM — bukan fill |
| 4 | Klik "ENTER" | Start gate → homepage | Reveal homepage | BELUM | tidak tercatat | Instant reveal, tanpa gerak |
| 5 | Scroll / tunggu | Gambar artwork grid | Lazy-load (kotak krem kosong lalu me-render) | BELUM | tidak tercatat | Loading, bukan gerak terverifikasi |
| 6 | Scroll | Sticky header di atas paragraf (About) | Header menumpuk teks | BELUM | tidak tercatat | Sticky header menumpuk atas paragraf saat scroll |

Terverifikasi: 1 animasi. BELUM: 5 animasi.

## 9. Halaman Kedua

- /about — https://nolanreyesnine.example — dibangun sebagai view kedua.
- Isi: fakta bio ("BORN." / "1990" / "LIVES & WORKS" / "COPENHAGEN, DENMARK" / "EDUCATION" / "MASTER OF FINE ART" / "2012–13" / "CHELSEA COLLEGE OF ART & DESIGN" / "BACHELOR OF FINE ART" / "2008–11" / "UNIVERSITY OF CENTRAL LANCASHIRE"), "ABOUT" raksasa tulisan tangan, paragraf pembuka, dan paragraf lanjutan yang terlihat saat scroll (baris pertama sebagian tertutup sticky header).
- Daftar exhibitions di bawah TIDAK tertangkap — tidak dibangun.
- Final reload pada About me-render konten yang sama, termasuk fakta bio dan paragraf pembuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Start gate milik situs sendiri (BUKAN cookie/login) — dibangun sebagai view pertama; klik "ENTER" membuka homepage.
- Marquee (§8A baris 1, Terverifikasi): dibangun dengan animasi CSS 20 detik linear infinite, arah normal (ke kiri), pause saat hover; teks marquee verbatim termasuk "STUD…" yang terpotong apa adanya.
- Gambar artwork lazy-load — dibangun sebagai placeholder berlabel (kotak krem kosong berlabel), tanpa mengarang isi gambar.
- Item grid "2021": judul di atas tahunnya tidak terbaca — dibangun dengan tahun "2021" saja tanpa judul yang dikarang.
- About sebagai view: fakta bio + paragraf pembuka + paragraf lanjutan yang dikutip verbatim; paragraf-paragraf lanjutan lain hanya terlihat topiknya (tension, hierarchy, destruction and construction, drawing, figuration, storytelling, concealing, erasing and aggregating) tanpa kutipan verbatim — TIDAK dibangun; daftar exhibitions TIDAK tertangkap — tidak dibangun.
- Sticky header menumpuk atas paragraf saat scroll — dibangun sebagai header sticky; tumpang tindih teks saat scroll adalah perilaku situs asli (didokumentasikan, bukan diperbaiki).
- Hover "EDITIONS" strikethrough (§8A baris 2, BELUM): dibangun sebagai instant swap (garis coret muncul seketika tanpa gerak).
- Hover "WORK" (§8A baris 3, BELUM): tanpa perubahan.
- Masuk lewat gate (§8A baris 4, BELUM): instant reveal, tanpa gerak.
- Harga verbatim: "€50.00" dicoret, "€1,245.00", "SOLD OUT", "LIMITED EDITION (50)", "EDITION OF 15". "CART (0)" verbatim.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal atau strip cookie yang terlihat.
- Gate "ENTER" adalah gate milik situs sendiri, bukan cookie/login.
- Tidak ada H1 di homepage (temuan terminal).
