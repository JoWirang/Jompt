# Prompt Replika 1:1 — Sightline Two van Sightline Two — https://sightlinetwo.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua internal (Notes) didokumentasikan di §9 dan dibangun sebagai view kedua (klik "NOTES"; klik "HOME" kembali ke homepage). Halaman VIDEOS tidak dibuka dan TIDAK dibangun. Tautan sosial eksternal didokumentasikan saja (nama), TIDAK dibangun sebagai halaman.

# Spesifikasi Replika 1:1 — Sightline Two van Sightline Two — https://sightlinetwo.example

Gabungan No. 551 (DPS batch 71, OnePageLove; DPS #351). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tautan "Framer", satu halaman kedua dibuka (Notes, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Sightline Two
- URL: https://sightlinetwo.example
- Jenis: situs pribadi — profil singkat, catatan (Notes), dan video; homepage satu viewport + halaman kedua Notes internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman hitam dengan teks putih.
- Navigasi vertikal di kiri: "HOME", "NOTES", "VIDEOS".
- Kolom sempit terpusat di tengah: foto portrait kecil di atas, lalu headline, lalu paragraf-paragraf pendek.
- Homepage muat dalam SATU viewport — tidak ada konten lebih lanjut yang muncul saat di-scroll.
- Urutan halaman: navigasi kiri — foto portrait — headline — paragraf pendek.

## 3. Warna

- Latar hitam; teks headline dan isi putih.
- Teks sekunder abu-abu redup.
- Tautan "Framer", "Festina", dan "Koen" berbentuk pill biru gelap.
- Foto portrait kecil di tengah atas.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf polos tegak yang bersih; headline lebih besar dari isi.
- Navigasi kiri memakai label kecil huruf kapital ("HOME", "NOTES", "VIDEOS").
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom sempit terpusat di tengah halaman.
- Navigasi vertikal di sisi kiri halaman.
- Foto portrait kecil terpusat di atas headline.
- Paragraf-paragraf pendek mengikuti headline, satu kolom.

## 6. Komponen

- Navigasi vertikal kiri: "HOME", "NOTES", "VIDEOS".
- Foto portrait kecil di atas headline.
- Headline: "Hi, I'm Sightline Two. I run Framer and Festina."
- Tautan pill biru gelap: "Framer", "Festina", "Koen".
- Paragraf pendek (lihat §7).
- Baris sosial: "I'm on Linkedin, Twitter and Youtube."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi kiri: "HOME" / "NOTES" / "VIDEOS"
- "Hi, I'm Sightline Two. I run Framer and Festina."
- "What I do: I spend my time building & writing. Sometimes I make videos. I get in the most trouble when I try to do too much at once."
- "I'm currently focussed on making Framer's design tools great and turning Festina Lente into a real company."
- "Want to know how my week was? Check out my newsletter."
- "I help startups build world class brands and design products with taste."
- "I believe the work speaks for itself."
- "In a former life, I co-founded Koen — a design agency in the Netherlands, where I was a designer."
- "Work with me: I also take on a handful of clients per year. If you'd like to work with me, send me an email."
- "I'm on Linkedin, Twitter and Youtube."

## 8. Animasi

- Load: tidak ada efek yang teramati; halaman identik pada kedua load.
- Scroll: tidak ada gerakan atau perubahan konten yang teramati; homepage muat satu viewport.
- Hover 2× pada tautan "Framer": tidak ada perubahan terlihat.
- Video: tidak ada video yang teramati memutar.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing |
| 1 | Load — seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 2 | Scroll — halaman | BELUM TERAMATI | tidak tercatat |
| 3 | Hover — tautan "Framer" | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- Notes — internal: https://sightlinetwo.example
- Layout: daftar catatan; tiap catatan menampilkan judul, kutipan satu baris, dan tanggal.
- Teks verbatim yang terlihat:
  - "Agent Templates" / "Templates need more than example pages to work well with Agents." / "SEPTEMBER 30, 2026"
  - "Make Haste, Slowly" / "Festina Lente is our reminder to move fast and build to last." / "MAY 7, 2026"
  - "Maker Taste" / "Using gives you opinions. Making gives you taste." / "APRIL 28, 2026"
  - "Walkie Talkie Problem" / "AI makes the first version easy. Getting it right is harder." / "APRIL 22, 2026"
- Tidak ada harga di halaman Notes.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "NOTES" di navigasi kiri; klik "HOME" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Foto portrait di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Tautan sosial "Linkedin", "Twitter", dan "Youtube" adalah tautan eksternal; alamat URL tujuannya tidak dikutip di laporan observasi, jadi di build tampil sebagai teks saja tanpa URL tujuan.
- "Check out my newsletter" dan "send me an email" hanya dikutip sebagai teks; tidak ada alamat email atau URL newsletter yang dikutip di laporan — tidak dibangun sebagai tautan tujuan.
- Kandidat terminal (TIDAK dipetakan ke §8A): preset link di CSS memakai transition 0.3s cubic-bezier(.44,0,.56,1) untuk anchor pill "Framer", "Festina", dan "Koen" — nilai ini hanya tercatat di section INSPEKSI TERMINAL pada prompt final; observasi tidak melihat perubahan saat hover, jadi §8A baris hover tetap BELUM TERAMATI dan durasinya tetap "tidak tercatat".
- Tidak ada harga di situs ini; tidak ada footer yang teramati.
- Tidak ada kontradiksi internal yang teramati antara teks-teks di atas.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman VIDEOS tidak dibuka — tidak dibangun dan isinya tidak dikutip.
- Apa pun di bawah satu viewport homepage: tidak ada; homepage muat satu viewport dan tidak ada konten lebih lanjut saat di-scroll.
- Tidak ada video yang teramati; tidak ada video yang dibangun.
- Tidak ada footer yang teramati; tidak ada footer yang dibangun.
- Alamat URL tujuan tautan sosial (Linkedin, Twitter, Youtube) tidak dikutip di laporan — tidak dibangun sebagai tautan.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + bedah CSS dengan python3). Homepage HTTP 200, 115.226 byte. CSS: 0 file eksternal — situs Framer, CSS inline di HTML, 3 blok `<style>`, 96.966 karakter dianalisis.

- Durasi terukur: SATU-SATUNYA transition di CSS — preset link `.framer-eWbvy .framer-styles-preset-aexbeb` (dipakai anchor pill "Framer", "Festina", "Koen"): `transition: color .3s cubic-bezier(.44,0,.56,1), background-color .3s cubic-bezier(.44,0,.56,1), border-radius .3s cubic-bezier(.44,0,.56,1), corner-shape .3s cubic-bezier(.44,0,.56,1)` → 0.3s. Easing lain: `ease` 2×, `linear` 1× (kemunculan mentah, tanpa deklarasi transition yang terpetakan). Tidak ada deklarasi transition/animation lain di CSS. Animasi lain (bila ada) digerakkan framer-motion via JS — durasinya tidak tertulis di CSS/HTML yang diunduh.
- Keyframes: tidak tercatat.
- Font: `GT Standard L` (Medium/Regular/Bold + varian Oblique, @font-face) — font utama; `Inter` (35×, fallback/placeholder); `Fragment Mono` (code).
- Warna: latar `#000` (41×); teks `#fff` (5×); teks sekunder `#aaa` / rgb(170,170,170); link pill biru `#51b5ff` / `#47b5ff` (+ varian alpha `#51b5ff40`, `#47b5ff33`); lain `#888`, `#555`, `#1f1f1f`, `#212121`, `#2b2b2b`, `#549ece`, `#958f7a`, `#8fceff`.
- Breakpoint: `810px` dan `1200px` — `@media(min-width:1200px)`, `@media(min-width:810px) and (max-width:1199.98px)`, `@media(max-width:809.98px)`.
- Radius: `50px` (2×, pill); sisanya variabel Framer (nilai tidak tertulis).
- Ukuran teks: H1 (preset `framer-styles-preset-11q1rzl`): 44px desktop / 36px tablet / 28px mobile, weight 500, line-height 1.2em, warna #fff. Body (preset `framer-styles-preset-196cel`): 20px. Nav (preset `framer-styles-preset-105c8g7`): 10px. Lain: 16px (3×), 18px, 10px (nav).
- H1/container/grid: `<h1>` 1 tag: `<h1 class="framer-text framer-styles-preset-11q1rzl">` — "Hi, I'm Sightline Two. I run Framer and Festina." Container: `framer-pm7whp-container`, `framer-fa8hgz-container`, `framer-u1rr01-container` (nav links); nav `framer-1gse8ee` dengan inline `transform:translateY(-50%)`. Inline style lain: `transform:none` (7×, elemen teks/foto).
- CATATAN PEMETAAN §8A: §8A-(1) load — tidak ada kandidat (tidak ada keyframe/transition load di CSS). §8A-(2) scroll — tidak ada kandidat (tidak ada nilai scroll di CSS). §8A-(3) hover "Framer" — TERPETAKAN ke transition preset link 0.3s cubic-bezier(.44,0,.56,1) (selector + properti + konteks cocok), TETAPI observasi tidak melihat perubahan dan keputusan koordinator: nilai ini terminal-only, §8A tetap "tidak tercatat" — baris hover tetap BELUM TERAMATI.
