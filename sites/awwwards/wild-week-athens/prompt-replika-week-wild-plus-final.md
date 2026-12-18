# Spesifikasi Replika 1:1 — Folio System Press — https://foliosystempress.example

Gabungan No. 718 (DPS batch 104, Awwwards; Awwwards 300-Tambahan #18). Diobservasi live 29 Nov 2026, browser desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah dan kembali ke atas, hover 2×, halaman kedua /athens-26. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada banner cookie.

## 1. Identitas

- Nama situs: Folio System Press
- URL: https://foliosystempress.example
- Jenis: halaman arsip acara tahunan perusahaan (remote-first, studio kecil di Vienna) — daftar kota Folio System Press Week per tahun.
- Bahasa: Inggris.
- Tidak ada login gate, age gate, atau banner cookie.

## 2. Struktur

- Latar putih dibagi grid biru pucat keabu-abuan.
- Heading besar hitam di kiri atas, paragraf intro di sel tengah, baris-baris teks kecil hitam dengan kotak placeholder biru pucat bersilang tempat foto berada.
- Baris-baris dipisahkan garis tipis biru pucat keabu-abuan.
- Footer teks kecil hitam, dua kata disorot kuning terang.
- Halaman kedua /athens-26 (internal, dibangun sebagai view kedua).
- Urutan halaman: heading "Folio System Press WEEK" — paragraf intro — baris kota 7 sampai 1 — footer.

## 3. Warna

- Latar putih, grid dan garis pemisah biru pucat keabu-abuan, teks hitam, kotak placeholder biru pucat bersilang, sorot footer kuning terang, sorot hover kuning terang, isian sel hover biru pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading besar hitam tebal, paragraf intro huruf kapital sans-serif, baris kota teks kecil hitam, label mono kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Grid 6 kolom di desktop (terukur terminal), baris kota sebagai grid baris penuh.
- Heading di kiri atas, paragraf intro di sel tengah.
- Setiap baris kota: nomor, nama kota, tanggal, tautan "VISIT SITE" / "NO SITE", dan sel placeholder foto.
- Footer satu baris teks kecil di bawah.

## 6. Komponen

- Heading: "Folio System Press WEEK".
- Paragraf intro (dua versi, lihat §7).
- Baris kota: "7" "Folio System Press" "03/26" "VISIT SITE"; "6" "VIENNA" "07/25" "VISIT SITE"; "5" "LONDON" "03/25" "NO SITE"; "4" "VIENNA" "06/24" "NO SITE"; "3" "MADRID" "03/24" "NO SITE"; "2" "VIENNA" "07/23" "NO SITE"; "1" "VIENNA" "01/23" "NO SITE".
- Sel foto: kotak biru pucat bersilang (placeholder, tidak ada foto yang load).
- Footer: "©2026 Folio System Press. ALL RIGHTS RESERVED." "MADE BY Folio System Press PROUDLY IN RESIDENCE".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Heading: "Folio System Press WEEK"
- Intro, versi pertama: "AS A REMOTE-FIRST COMPANY WITH A SMALL STUDIO IN VIENNA, Folio System Press WEEKS ARE OUR WAY OF GETTING EVERYONE TOGETHER IN ONE PLACE. ONCE A YEAR, WE PICK A CITY AND WORK, EXPLORE, AND CELEBRATE TOGETHER — AND DOCUMENT IT ALL ON THE GO. — THE Folio System Press TEAM"
- Intro, versi kedua (terlihat setelah scroll ke bawah lalu kembali ke atas, dalam satu sesi): "AS A REMOTE-FIRST COMPANY WITH A SMALL STUDIO IN VIENNA, Folio System Press WEEKS ARE OUR WAY OF GETTING EVERYONE IN THE SAME PLACE AT THE SAME TIME. TO CATCH UP PROPERLY, WORK SIDE BY SIDE, AND REMEMBER WE'RE MORE THAN JUST CO-WORKERS."
- Baris kota: "7" / "Folio System Press" / "03/26" / "VISIT SITE" — "6" / "VIENNA" / "07/25" / "VISIT SITE" — "5" / "LONDON" / "03/25" / "NO SITE" — "4" / "VIENNA" / "06/24" / "NO SITE" — "3" / "MADRID" / "03/24" / "NO SITE" — "2" / "VIENNA" / "07/23" / "NO SITE" — "1" / "VIENNA" / "01/23" / "NO SITE"
- Footer: "©2026 Folio System Press. ALL RIGHTS RESERVED." / "MADE BY Folio System Press PROUDLY IN RESIDENCE"

## 8. Animasi

- Load halaman: blok biru pucat menutupi huruf heading dan intro, lalu huruf terlihat penuh; tertangkap dalam dua state (tertutup blok → terlihat penuh).
- Scroll/waktu: paragraf intro berubah dari versi pertama ke versi kedua dalam satu sesi setelah scroll; dua versi lengkap tertangkap.
- Hover "VISIT SITE" di bawah "Folio System Press": disorot kuning terang. Hover baris Vienna: sel terisi biru pucat. Perubahan warna saja, tidak ada gerak tertangkap.
- Sel foto: kotak biru pucat bersilang tetap statis; tidak ada foto yang load.
- Durasi animasi tidak terukur di layar; dicatat "tidak tercatat" di §8A.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load | Heading dan teks intro | Blok biru pucat menutupi huruf, lalu huruf terlihat penuh; tertangkap tertutup blok dan terlihat penuh | Terverifikasi | tidak tercatat | Stand-in §11: reveal 0,6 detik |
| 2 | Scroll / waktu (pemicu persis tidak ditetapkan) | Paragraf intro | Teks berubah dari versi pertama ke versi kedua; dua versi lengkap tertangkap dalam satu sesi setelah scroll | Terverifikasi | tidak tercatat | Stand-in §11: rotasi teks 8 detik/versi |
| 3 | Hover | Tautan "VISIT SITE" / sel baris Vienna | Sorot kuning terang dan isian sel biru pucat; perubahan warna saja, tidak ada gerak tertangkap | BELUM | tidak tercatat | Hover highlight / cell-fill |
| 4 | Page load | Sel foto (placeholder) | Kotak biru pucat bersilang tetap statis; tidak ada foto yang load | BELUM | tidak tercatat | Foto tidak pernah load |

Terverifikasi: 2 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- /athens-26 — https://foliosystempress.example dibuka lewat "VISIT SITE" di bawah Folio System Press.
- Area atas: area kosong pucat yang besar, tanpa copy hero yang terlihat.
- Copy yang terlihat di bawah area kosong: "THE FACTS" / "D." / "March 26 – 29, 2026" / "P." [terpotong] / "27 Mythical Creatures" [terpotong].
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "VISIT SITE" Folio System Press membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Stand-in r1: reveal blok biru 0,6 detik (preseden 639). Nilai ini stand-in build, BUKAN nilai terukur — §8A r1 tetap "tidak tercatat". Nilai fade appear 0,1 detik dari inspeksi terminal HANYA kandidat, bukan fill: efek teramati adalah wipe blok, bukan fade.
- Stand-in r2: rotasi teks intro 8 detik/versi (preseden word-rotation 632: 8 detik/kata). Nilai ini stand-in build, BUKAN nilai terukur — §8A r2 tetap "tidak tercatat".
- Sel foto hanya placeholder kotak biru bersilang (tidak ada foto yang load) — dibangun sebagai placeholder berlabel "[GAMBAR]".
- Halaman kedua /athens-26: area atas kosong pucat + "THE FACTS" + "March 26 – 29, 2026" + "27 Mythical Creatures" [terpotong] — dibangun seperti terlihat; teks [terpotong] JANGAN dilengkapi.
- Footer: dua kata disorot kuning terang di observasi, tapi kata mana yang disorot tidak teridentifikasi di screenshot — build menampilkan footer tanpa sorot spesifik.
- Load 1 dan load 2 (reload) sama-sama dimulai dengan teks tertutup blok biru pucat lalu tersingkap ke teks yang sama; tidak ada perbedaan lain antar load. Perubahan teks intro terjadi setelah scroll, bukan antar load.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada banner cookie / pop-up yang terlihat di homepage ini.
- Teks yang terpotong di tepi screenshot ("P." dan "27 Mythical Creatures" di halaman /athens-26) — ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada pop-up lain yang terlihat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS + bedah python3). Homepage HTTP 200, 306.229 byte, 1,03 detik. Situs Framer. Cek silang curl: "Folio System Press WEEK" 7×.

- CSS: TIDAK ADA file CSS eksternal yang dirujuk homepage (0× `.css` di HTML). Semua CSS ada di 4 blok `<style>` inline (11.157 B + 317 B + 107.990 B + 96 B, diekstrak dan dibedah). Copy homepage ("Folio System Press WEEK", intro, "Folio System Press") 0× di HTML statis — dirender client-side oleh bundle Framer (`script_main.*.mjs`).
- Font: `Inter` (28×), `"IBM Plex Mono", monospace` (14×), `"IBM Plex Mono"` (5×), `"Albert Sans"` (4×).
- Warna token: `#000` (50×); biru `#54b9f4` (token `--token-ed364879-f1a6-46fb-adfa-562f605a2417`); kuning highlight `#f5ff2e` (token `--token-06ac86f6-a97e-449f-94f5-d4da25d3a6c5`); `#fff`; `#d0eeff`.
- Breakpoint: `(min-width: 1800px)`, `(min-width: 1400px) and (max-width: 1799.98px)`, `(min-width: 810px) and (max-width: 1399.98px)`, `(max-width: 809.98px)`.
- Border-radius: `inherit` saja — tidak ada nilai radius eksplisit.
- Ukuran teks: `10px` / `12px` / `14px` / `16px` / `18px` / `20px`; `var(--framer-font-size, 16px)`.
- H1: tidak ada tag `<h1>` di HTML statis (hero dirender JS Framer).
- Container/grid: `container` 217× di HTML; grid `repeat(6, minmax(50px,1fr))`, `repeat(3, minmax(50px,1fr))`; max-width `100%`.
- Keyframes: tidak ada. Satu-satunya `transition` di CSS: preset link `color .4s cubic-bezier(.12,.23,.5,1), text-decoration-color .4s cubic-bezier(.12,.23,.5,1), text-decoration-thickness .4s cubic-bezier(.12,.23,.5,1), text-underline-offset .4s cubic-bezier(.12,.23,.5,1)`.
- CATATAN PEMETAAN §8A (718, 2/4 — TIDAK ADA fill):
  - r1 — reveal blok biru (Terverifikasi): tidak tercatat. Payload `<script type="framer/appear">` di HTML hanya berisi fade opacity `0.001 → 1`, duration 0.1s, delay 0.2s, ease [0,0,1,1] (5 entri) — itu fade biasa, bukan wipe blok biru; blok biru penutup huruf tidak punya durasi di CSS/HTML (digerakkan runtime Framer motion JS). Kandidat (ragu, bukan TERPETAKAN): fade appear 0.1s itu — ragu karena efek teramati adalah blok menutupi lalu tersingkap, bukan fade opacity, dan hash komponennya tidak dapat dipetakan ke elemen heading/intro.
  - r2 — rotasi teks intro (Terverifikasi): tidak tercatat. Kedua versi intro 0× di HTML statis (copy hidup di bundle Framer JS); interval rotasi dijalankan JS, tidak ada durasinya di CSS/HTML.
  - r3 — hover "VISIT SITE" highlight kuning (BELUM): tidak tercatat. Transition link `.4s` cubic-bezier(.12,.23,.5,1) hanya mencakup color/text-decoration — bukan background. Token kuning `#f5ff2e` ada, tapi tidak ada aturan hover background di CSS (highlight diterapkan runtime Framer). Kandidat (ragu): transition link `.4s` di atas, dengan keraguan yang sama.
  - r4 — placeholder foto statis (BELUM): tidak tercatat (konsisten dengan statis). Sel foto = kotak border `#54b9f4` (aspect-ratio, tanpa background/foto); tidak ada transition/animation pada sel tersebut.
  - Terminal-only, jangan isi §8A: appear fade 0.1s delay 0.2s (lihat r1); 132 elemen `data-framer-appear-id` di HTML, 127× inline `opacity: 0.001` — entrance generik Framer yang tidak dapat dipetakan per elemen.
