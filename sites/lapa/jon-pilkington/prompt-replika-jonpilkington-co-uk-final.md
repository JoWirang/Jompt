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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:01 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3 + cek chunk JS utama hanya untuk nilai durasi/interval yang jelas). Homepage HTTP 200, 280.432 byte (pengukuran ulang: 280.458 byte). CSS: 10 file — `entry.D32x8_z9.css` 7.054, `default.ivP1PsUp.css` 14.291, `RichText.8la6rAWt.css` 1.421, `pages.BWkh2FRI.css` 6.383, `UpdatesEntryCard.DSh-wNfj.css` 735, `ImgWithRatio.pFM5XRia.css` 193, `VideoWithRatio.B6hE8xxR.css` 195, `useSingleVariantQuantity.C7HMNIEP.css` 1.150, `WorkCard.VMvCgoIQ.css` 757, `404.CmsQbIQp.css` 402 karakter. Total CSS dibedah: 32.575 karakter. Tidak ada H1 di homepage. JS utama: `/_nuxt/DpH30BTz.js` (246.322 karakter) — dicek, tidak memuat nilai marquee (durasi marquee ada di inline style HTML). Inline style transition/animation di HTML: 0 — kecuali inline style marquee (variabel durasi, lihat bawah).

- **Durasi/easing:**
  - Marquee pengumuman (elemen `div.marquee`): `animation-name: animation-95b6e353; animation-timing-function: linear; animation-iteration-count: infinite; animation-duration: var(--v619e8546); animation-direction: var(--v155af870)`; `@keyframes animation-95b6e353 { 0% { transform: translate(0) } to { transform: translate(calc(-100% - 1ch)) } }`; nilai variabel di inline style elemen itu sendiri: `style="--v619e8546:20s;--v155af870:normal;"` → **durasi 20 detik, linear, infinite, arah normal**; `div.marquee:hover ul.items { animation-play-state: paused }` (jeda saat hover). Tinggi strip: `--ticker-height: 40px`.
  - Tombol REFRESH (dot): `.4s ease-in-out refresh-dot-1/2/3-cycle-ae6e2448`; keyframes menggeser dot 4,5px/9,5px.
  - Transisi lain: `opacity .3s ease-in-out` (detail kartu kerja), `color .3s ease-in-out` (header), `opacity .3s` (nav kecil fade-enter/leave).
  - Easing: `ease-in-out`, `linear`. Tidak ada nilai waktu lain di CSS (pemindaian `time values` kosong di luar yang di atas).
  - Keyframes: `animation-95b6e353` (marquee), `refresh-dot-1-cycle-ae6e2448`, `refresh-dot-2-cycle-ae6e2448`, `refresh-dot-3-cycle-ae6e2448`.
- **Font:** `--font-primary: "Founders Grotesk", sans-serif`; `--font-mono: "Founders Grotesk Mono", monospace`; `--font-script: "JP Script", sans-serif`. File woff2: `./JPScript-Regular.Dhz1pyaO.woff2`, `./founders-grotesk-mono-regular.E6-zoYap.woff2`, `./founders-grotesk-text-regular.DY3dPfe7.woff2`.
- **Warna (token/hex terukur):** `--color-black: #151414`, `--color-off-white: #f0eae4`, `--color-green: #d2d2b3` (latar marquee + nav), `#c51d0c` (merah), `#9ca3af`, `#e5e5d2`, `#e5e7eb`, `#000`, `#fff`.
- **Breakpoint @media:** tidak ada breakpoint `@media` dengan nilai px di CSS yang dibedah ('tidak tercatat' — layout memakai variabel padding responsif).
- **Border-radius:** `30px`, `50%`.
- **Font-size:** `--font-size-base: 14px/15px/16px`, `--font-size-sm: 12px`, `--font-size-md: 14px`, `--font-size-lg: 18px/20px`, `--font-size-xl: 22px/24px`; nilai lain `18px`, `100px`, `220px`, `calc(4px + 12.5vw)`.
- **Layout:** `--site-max-width: 1728px`, `--header-height: 70px`, `--ticker-height: 40px`, `--padding-base: 20px/30px/40px`; tidak ada `max-w-[...]`/`grid-cols-*` Tailwind di HTML.

**Pemetaan §8A:**
- r1 marquee atas = Terverifikasi (scroll horizontal kontinu) → TERPETAKAN. Nilai: durasi satu putaran 20 detik, easing linear, infinite, arah normal (kiri), translate(-100% − 1ch) per putaran; pause saat hover; tinggi strip 40px. Sumber: inline style elemen `div.marquee` (`--v619e8546:20s`) + aturan `ul.items` dan `@keyframes animation-95b6e353` di CSS Nuxt.
- r2 hover EDITIONS strikethrough = BELUM (instant swap) → tidak diisi. (Terminal: `text-decoration: line-through` pada hover, tanpa nilai durasi — 'tidak tercatat'.)
- r3 hover WORK = BELUM → tidak diisi. (Terminal: `color .3s ease-in-out` pada header ada, tapi baris BELUM — bukan fill.)
- r4 masuk lewat gate = BELUM → tidak diisi.
- r5 lazy-load gambar = BELUM → tidak diisi.
- r6 sticky header = BELUM → tidak diisi.
- Animasi dot REFRESH 0,4 detik: terminal-only (tombol REFRESH bukan baris §8A).
