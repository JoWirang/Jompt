# Spesifikasi Replika 1:1 — Velora 99 — https://velora99.example

Gabungan No. 926 (DPS batch 146, OnePageLove). Diobservasi live 29 Nov 2026 ~15:48–16:02 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, tidak ada halaman kedua internal (navigasi berupa anchor di halaman yang sama; "Buy" eksternal ke velora99.example, tidak dibuka). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner, pop-up, atau chat widget terlihat.

## 1. Identitas

- Nama situs: Velora 99
- URL: https://velora99.example
- Jenis: situs showcase typeface (Velora 99, Grilli Type) — huruf membulat terinspirasi rambu konstruksi Jepang.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Navigasi atas: tombol-tombol pill "Story", "Design", "Typeface", "Mono", "Mega", "Emoji", "Overview", "Try", "Buy" — semuanya anchor di halaman yang sama, kecuali "Buy" (eksternal, https://velora99.example hanya didokumentasikan, tidak dibuka).
- Indikator "Loading.." / "Loading" di atas halaman.
- Progress bar di atas halaman.
- Hero: "Velora 99" sangat besar + "SCROLL" di bawah hero (terlihat di beberapa screenshot, absen di lainnya termasuk final reload — dibangun dalam state load 1, lihat §11).
- Section Story, Design, Mega, Overview (grid besar emoji dan huruf), footer volcano berisi daftar typeface Grilli Type.
- Section Typeface dan Mono dilewati lompatan scroll besar — TIDAK terbaca jelas di screenshot, TIDAK dikutip/dibangun (§11).
- Urutan halaman: navigasi — "Loading.." — hero "Velora 99" — Story — Design — Mega — Overview (grid emoji dan huruf) — footer volcano.

## 3. Warna

- Langit biru terang di hero, huruf display kuning pucat sangat besar dengan bayangan gelap.
- Tombol navigasi pill kecil warna-warni: pink, oranye, kuning, hijau, teal, dan putih.
- Section hitam dengan huruf membesar multicolor, section hijau dengan judul kuning, grid emoji hitam-putih.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf display sangat besar, membulat, dengan terminal membulat dan alur seperti sapuan kuas.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Navigasi satu baris pill di atas.
- Hero lebar penuh dengan "Velora 99" sangat besar di tengah.
- Section teks dengan paragraf di tengah halaman.
- Section hitam lebar penuh dengan huruf membesar.
- Grid besar emoji dan huruf di section Overview.
- Footer volcano berisi daftar nama typeface.

## 6. Komponen

- Navigasi: "Story", "Design", "Typeface", "Mono", "Mega", "Emoji", "Overview", "Try", "Buy" (tombol pill warna-warni).
- Indikator "Loading.." / "Loading" (terlihat lebih dari 10 detik di load 1).
- Progress bar atas (oranye pendek di satu load, hijau panjang di load lain — dibangun state load 1, lihat §11).
- Hero: "Velora 99", "SCROLL" (huruf multicolor di bawah hero, terlihat di beberapa screenshot).
- Story: "Japanese construction signage has come to define the modern urban landscape with its friendly rounded letters that warn, guide and inform. Velora 99 began as a study of these signs, exploring how their shapes communicate both warmth and urgency. The typeface is a contemporary interpretation of a classic design, inspired by the aesthetics of rounded typefaces found in Japanese signage."
- Design: "Finding harmony between the human hand and machine is the essence of Velora 99. The monolinear strokes are softened by the rounded terminals and brush-like flow." dan "For a more casual look, the typeface also offers alternative single-story versions of a and g."
- Mega: "Breaking free from the constraints of body text, Velora 99 Mega takes the liberty to pump the design language up a notch. As the fullest expression of roundness in the family, Mega's strokes inflate and deflate into each other—as if the letters were on the verge of bursting. This delightful, stadium-sized typeface embraces the variable font format, so you can seamlessly tether between maximum and minimum counter and inlet sizes."
- Overview: "OVERVIEW" + grid besar emoji dan huruf (grid dicatat sebagai grid, tidak ditranskrip huruf demi huruf).
- Footer volcano: "GT ALPINA", "GT AMERICA", "GT CINETYPE", "GT EESTI", "GT FLEXA", "GT HAPTIK", "GT SUPER", "GT WALSHEIM", "GT ZIRKON".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi: "Story" / "Design" / "Typeface" / "Mono" / "Mega" / "Emoji" / "Overview" / "Try" / "Buy"
- "Loading.." / "Loading"
- Hero: "Velora 99" / "SCROLL"
- Story: "Japanese construction signage has come to define the modern urban landscape with its friendly rounded letters that warn, guide and inform. Velora 99 began as a study of these signs, exploring how their shapes communicate both warmth and urgency. The typeface is a contemporary interpretation of a classic design, inspired by the aesthetics of rounded typefaces found in Japanese signage."
- Design: "Finding harmony between the human hand and machine is the essence of Velora 99. The monolinear strokes are softened by the rounded terminals and brush-like flow." / "For a more casual look, the typeface also offers alternative single-story versions of a and g."
- Mega: "Breaking free from the constraints of body text, Velora 99 Mega takes the liberty to pump the design language up a notch. As the fullest expression of roundness in the family, Mega's strokes inflate and deflate into each other—as if the letters were on the verge of bursting. This delightful, stadium-sized typeface embraces the variable font format, so you can seamlessly tether between maximum and minimum counter and inlet sizes."
- Overview: "OVERVIEW" + grid besar emoji dan huruf (tidak ditranskrip)
- Footer volcano: "GT ALPINA" / "GT AMERICA" / "GT CINETYPE" / "GT EESTI" / "GT FLEXA" / "GT HAPTIK" / "GT SUPER" / "GT WALSHEIM" / "GT ZIRKON"

## 8. Animasi

- Scroll: wajah hero, awan, dan "Velora 99" bergerak/membesar saat scroll — scroll-driven (BELUM).
- Scroll: progress bar atas terisi dan berubah warna — scroll-driven (BELUM).
- Hover "Story" dan "Design": tidak ada perubahan warna atau gerak terlihat (BELUM).
- Load: indikator "Loading.." tampil; gerak kontinu tidak terverifikasi (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll | Hero ("Velora 99", wajah, awan) | Wajah hero, awan, dan "Velora 99" bergerak/membesar saat scroll | BELUM | tidak tercatat | Scroll-driven; gerak tidak terukur sebagai durasi |
| 2 | Scroll | Progress bar atas | Progress bar terisi dan berubah warna saat scroll | BELUM | tidak tercatat | Scroll-driven |
| 3 | Hover | "Story" di navigasi | Tidak ada perubahan warna atau gerak terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 4 | Hover | "Design" di navigasi | Tidak ada perubahan warna atau gerak terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 5 | Load | Indikator "Loading.." | Indikator "Loading.." tampil; gerak kontinu tidak terverifikasi | BELUM | tidak tercatat | Terlihat lebih dari 10 detik di load 1; nilai spinner 1 detik + reload 5 detik milik halaman challenge Cloudflare (terminal), JANGAN dipakai |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua internal — navigasi utama adalah anchor di halaman yang sama.
- "Buy" eksternal: https://velora99.example — hanya didokumentasikan, tidak dibuka, tidak dibangun sebagai halaman.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- "Try", "Buy", dan "SCROLL" terlihat di beberapa screenshot atas dan absen di lainnya, termasuk final reload — build menampilkan ketiganya dalam state load 1 + §11.
- Progress bar atas: oranye pendek di satu load, hijau panjang di load lain — build memakai state oranye pendek (state load 1) + §11; varian hijau panjang dicatat di sini dan di laporan-beda.
- Section Typeface dan Mono dilewati lompatan scroll besar — judul/paragrafnya tidak terbaca jelas di screenshot, jadi TIDAK dikutip dan TIDAK dibangun; nav tetap menampilkan "Typeface" dan "Mono" sebagai anchor (anchor mengarah ke section yang tidak dibangun — dicatat di sini).
- "Loading.." terlihat lebih dari 10 detik di load 1 — build menampilkannya sebagai teks statis (gerak kontinu tidak terverifikasi, §8A r5 BELUM).
- Inspeksi terminal DIBLOKIR (halaman challenge Cloudflare) — tidak ada nilai CSS situs; nilai spinner 1 detik + reload 5 detik milik halaman challenge, JANGAN dipakai untuk §8A (lihat section INSPEKSI TERMINAL di prompt final).
- Tidak ada cookie banner, pop-up, atau chat widget yang terlihat di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Section Typeface dan Mono — judul/paragraf tidak terbaca jelas di screenshot (lompatan scroll besar) — tidak dikutip, tidak dibangun.
- Grid emoji dan huruf di Overview — dicatat sebagai grid, tidak ditranskrip huruf demi huruf; build memakai area placeholder grid.
- "Buy" eksternal (velora99.example) — tidak dibuka, tidak dibangun sebagai halaman; hanya didokumentasikan.
- Tidak ada banner cookie/privacy di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:07–16:30 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3, hanya baca). **Status: DIBLOKIR — halaman challenge Cloudflare ("One moment, please..."), STOP tanpa retry.**

- curl 1×: HTTP 200 tapi isi BUKAN situs Velora 99 — 11.959 byte halaman challenge (judul "One moment, please..."), berisi skrip anti-bot ter-obfuskasi (cek webdriver / userAgent headless) + spinner loader.
- Homepage asli TIDAK terambil; 0 file CSS situs ditemukan (tidak ada href .css di halaman challenge).
- Catatan: curl parent 29 Nov ~16:03 sempat dapat 200 / 291.914 B ("Velora 99" 70×) — challenge muncul bergantian; tetap STOP sesuai aturan, jangan retry/bypass.
- **Nilai di bawah ini MILIK HALAMAN CHALLENGE, BUKAN situs Velora 99 — terminal-only, JANGAN dipakai untuk §8A:**
  - Spinner: `.spinner { animation: spin 1s ease-out; }`, `@keyframes spin` 0→360deg (1 detik, ease-out).
  - Auto-reload halaman challenge: `setTimeout(function(){ window.location.reload(); }, 5000)` = 5 detik.
  - Font challenge: Montserrat, 3rem, warna rgba(38,122,72,0.86); border-radius 51px; breakpoint min-width 1450px (challenge page).

- CATATAN PEMETAAN §8A (0/5, semua BELUM):
  - r1 hero/awan scroll-driven — BELUM — nilai terminal-only, JANGAN isi §8A (terminal diblokir, tidak ada nilai situs).
  - r2 progress bar scroll-driven — BELUM — nilai terminal-only, JANGAN isi §8A.
  - r3 hover "Story" — BELUM — nilai terminal-only, JANGAN isi §8A.
  - r4 hover "Design" — BELUM — nilai terminal-only, JANGAN isi §8A.
  - r5 indikator "Loading.." — BELUM — nilai terminal-only, JANGAN isi §8A. (Catatan: auto-reload 5 detik di atas milik halaman challenge, bukan indikator "Loading.." situs — jangan dipetakan.)
