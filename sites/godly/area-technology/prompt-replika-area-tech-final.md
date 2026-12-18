# Spesifikasi Replika — Index Weekly East (indexweeklyeast.example)

## 1. Identitas Situs

- Nama situs: Index Weekly East
- URL: https://indexweeklyeast.example
- Judul halaman: "Index Weekly East"
- Jenis: situs studio desain, homepage satu viewport yang sangat minimal
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (browser Environment 1, homepage dimuat 2x, hover 2x, satu halaman kedua dibuka)
- Nomor gabungan: 329 (DPS batch 26, Godly)

## 2. Struktur Halaman

- Homepage satu viewport, latar putih, tidak bisa di-scroll.
- Huruf "Index Weekly East" raksasa biru-abu pucat terpotong di tepi atas.
- Satu gambar artwork besar di tengah (bisa diklik sebagai tautan; labelnya berubah mengikuti artwork, mis. "Parabolic Sweep", "Kazoo Surf").
- Teks kecil kiri bawah: "DESIGN STUDIO FOR ADVANCED VISUAL TECHNOLOGY".
- Dua kontrol kanan bawah: "PROJECTS" (dengan ikon folder) dan "INFORMATION" (dengan ikon "i" dalam lingkaran).
- Tidak ada bar navigasi terlihat, tidak ada footer, dan tidak ada konten scroll di homepage.

## 3. Warna

- Described, no hex published.
- Latar putih; huruf "Index Weekly East" biru-abu pucat dan hitam; artwork tengah berwarna penuh.

## 4. Tipografi

- Described, no font names published.
- Huruf sans-serif hitam/pucat sangat tebal dan lebar untuk "Index Weekly East"; sans-serif kapital kecil untuk teks sudut.

## 5. Teks dan Konten (Verbatim)

- "Index Weekly East" (raksasa, terpotong di tepi atas)
- "DESIGN STUDIO FOR ADVANCED VISUAL TECHNOLOGY"
- "PROJECTS" (dengan ikon folder)
- "INFORMATION" (dengan ikon "i" dalam lingkaran)
- Label artwork yang tercatat: "Parabolic Sweep", "Kazoo Surf".
- Halaman Projects: "©2025 Index Weekly East".
- Folder halaman Projects (nama + warna seperti terlihat):
  - "OPENAI" (biru terang)
  - "PARTYDAO" (hitam/abu-abu)
  - "UNISWAP" (pink magenta)
  - "SKY" (abu-biru pucat)
  - "XVG" (merah)
  - "SHIELDS" (oranye)
  - "TBPN" (hijau gelap)
- Tidak ada teks lain yang terlihat di homepage.

## 6. Tombol, Tautan, dan Menu

- Artwork tengah bisa diklik sebagai tautan (label berubah mengikuti artwork).
- "PROJECTS" — tautan ke halaman Projects.
- "INFORMATION" — kontrol dengan ikon "i" dalam lingkaran (tidak dibuka saat observasi; isinya tidak terverifikasi).
- Tidak ada cookie banner, pop-up, atau login yang terlihat.

## 7. Gambar dan Media

- Artwork tengah adalah gambar proyek (4 artwork berbeda teramati antar pengamatan: gradien oval vertikal "Parabolic Sweep"; bentuk bintang/bunga simetris berkilau dengan tengah cyan; bentuk lingkaran besar metalik perak/biru dengan globe hijau bertitik; peselancar kartun perak di papan selancar cyan "Kazoo Surf").
- Tidak ada gambar situs yang direplika sebagai aset eksternal; build memakai placeholder netral berlabel untuk keempat artwork.
- Tidak ada video atau audio yang teramati.

## 8. Animasi

### 8A. Tabel Per-Animasi

| No. | Animasi | Pemicu | Status | Durasi / Easing |
|---|---|---|---|---|
| 1 | Artwork hero berganti otomatis antar pengamatan tanpa interaksi: "Parabolic Sweep" (gradien oval vertikal, tengah biru/hijau dengan tepi pink dan kuning), lalu bentuk bintang/bunga simetris berkilau dengan tengah cyan, lalu lingkaran besar metalik perak/biru dengan globe hijau bertitik, lalu peselancar kartun perak "Kazoo Surf" | Load dan waktu berjalan | Terverifikasi | tidak tercatat |
| 2 | Hover logo/artwork tengah | Hover, 2x | BELUM TERAMATI | tidak tercatat |
| 3 | Folder halaman Projects muncul | Load halaman Projects | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 (No. 1). Belum teramati: 2 (No. 2 dan No. 3).

Catatan §8A: transisi pergantian artwork sendiri tidak terlihat bergerak dan tidak ada interval yang terukur — durasi baris No. 1 tetap "tidak tercatat" (rotasi via JS React; container artwork kosong di HTML mentah; tidak ada nilai di CSS — lihat section INSPEKSI TERMINAL di prompt). Baris No. 2: tidak ada pembesaran, highlight, atau gerakan terlihat saat hover; perubahan artwork dikaitkan dengan rotasi berwaktu, bukan hover. Baris No. 3: ketujuh folder muncul statis saat load halaman Projects.

## 9. Interaksi dan Perilaku

- Artwork tengah berubah otomatis antar pengamatan tanpa interaksi.
- Klik "PROJECTS" membuka halaman Projects (https://indexweeklyeast.example).
- Hover logo/artwork tengah 2x: tidak ada perubahan terlihat.
- Homepage tidak bisa di-scroll — scroll ke bawah tidak menghasilkan perubahan.
- Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima.

## 10. Responsif

- Tidak terverifikasi: hanya ukuran desktop yang diobservasi.
- Nilai breakpoint CSS terukur ada di section INSPEKSI TERMINAL di prompt (bukan hasil observasi browser).

## 11. Batasan dan Catatan Build

- Build memakai placeholder netral berlabel untuk keempat artwork (bukan gambar asli). Hanya "Parabolic Sweep" dan "Kazoo Surf" yang merupakan label situs yang tercatat; dua artwork tengah lainnya diberi label deskriptif netral ("Star / flower shape", "Metallic circle with globe") karena label situsnya tidak terekam saat observasi — dicatat juga di laporan-beda.
- Rotasi artwork di build berjalan otomatis dengan interval placeholder netral 6 detik (bukan nilai terukur; interval asli tidak tercatat) dan bisa dimajukan dengan klik pada artwork.
- Halaman Projects di-build sebagai tampilan kedua dalam file yang sama: logo "Index Weekly East" hitam di tengah atas, satu baris tengah tujuh ikon folder berwarna, "©2025 Index Weekly East" di tengah bawah.
- "INFORMATION" di build bersifat data-dead: kontrol ini tidak dibuka saat observasi sehingga isinya tidak terverifikasi dan tidak dikarang.
- Teks kapital di build ditulis literal huruf besar, bukan dengan CSS text-transform.
- Build tidak mengandung audio.

## 12. Yang Tidak Terverifikasi / Page-Data Only

- Interval rotasi artwork hero dan durasi transisi pergantiannya: tidak tercatat (tidak ada di CSS; rotasi via JS React).
- Isi "INFORMATION": tidak dibuka saat observasi, tidak terverifikasi, tidak di-build.
- Durasi fade-in load: tidak ada nilai yang terukur, tidak tercatat.
- Label situs untuk artwork kedua (bintang/bunga) dan ketiga (lingkaran metalik/globe): tidak terekam saat observasi; placeholder di build diberi label deskriptif, bukan label situs.
- Tidak ada teks lain yang hanya berasal dari page data yang dimasukkan ke build; seluruh teks build berasal dari teks yang terlihat di layar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://indexweeklyeast.example — dicek terminal 27 Nov 2026, homepage 7.443 byte (shell Next.js — konten dirender React), CSS 1 file, total 20.152 karakter (`/_next/static/css/fa5ec37aeda139f2.css`, Tailwind v4). 0 blok `<style>`, 16 atribut `style=` inline.

Font: TIDAK ADA @font-face; stack sistem: `var(--font-sans)` / ui-sans-serif / system-ui / sans-serif; mono: `var(--font-mono)` / ui-monospace / SFMono-Regular / Menlo / Monaco / Consolas / Liberation Mono / Courier New / monospace.

Warna token: #000 (5x), #222 (6x), #262a2c (4x), #fff (3x), #8ea4b8 (1x), #0DBCE3 (1x). Warna inline di HTML: wordmark SVG "Index Weekly East" fill **#A1B3C3**, teks bawah fill/color **#8696A4**. Token Tailwind: --color-gray-100/300/500/600/800/900 (oklch), --color-black=#000, --color-white=#fff.

Elemen utama / inline style: H1: TIDAK ADA. Wordmark "Index Weekly East" adalah SVG inline (path, fill #A1B3C3). Artwork tengah: container KOSONG di HTML mentah (`<div class="flex items-center justify-center h-64"></div>`) — dirender JS. Inline style: `height:calc(100dvh - 80px)` (Index Weekly East artwork), segitiga kecil (border trick, 5px/8px, hitam). Overlay hitam fixed: `transition-opacity duration-300 ease-out opacity-0 pointer-events-none`. Header logo: `transition-all duration-300 ease-out`. Bar bawah: `transition-opacity duration-300 ease-out`.

Durasi & easing:

| Elemen | Nilai terukur | Sumber |
|---|---|---|
| Default transition (Tailwind v4) | `--default-transition-duration:.15s`, timing `cubic-bezier(.4,0,.2,1)` | CSS :host/:root |
| Overlay hitam / header / bar bawah | `duration-300` = **0.3s ease-out** (3x di HTML) | CSS + HTML |
| Class durasi tersedia | `duration-200` = .2s, `duration-300` = .3s, `duration-700` = .7s (class ada di CSS; `duration-700`/`duration-200` 0x di HTML mentah) | CSS |
| Easing class | `ease-in-out`, `ease-out` (var --ease-in-out / --ease-out) | CSS |

TIDAK ADA @keyframes sama sekali di CSS. Easing tersering: ease (9x), ease-out (4x), ease-in-out (4x), cubic-bezier(.4,0,.2,1) (2x).

Layout & mobile: Breakpoint: hanya `md:` 768px (1x). Container: skala max-width Tailwind 40rem/48rem/64rem/80rem/96rem. Radius: 25rem (1x), 38px (1x). Font-size: 10px, 11px, 13px, 14px, 1em, 75%, 80%. Mobile: `px-4` vs `md:px-8`, `pt-4` vs `md:pt-6`, `gap-1` vs `md:gap-3`, logo `w-20` vs `md:w-24`. `prefers-reduced-motion` 0 aturan.

Yang BELUM TERAMATI: interval rotasi artwork hero ("Parabolic Sweep" → "Kazoo Surf" dst.) — TIDAK ADA di CSS (rotasi via JS React; container artwork kosong di HTML mentah) → tidak tercatat. Durasi transisi pergantian artwork — tidak ada di CSS → tidak tercatat. Durasi fade-in load — tidak ada nilai → tidak tercatat.

## GENERATION PROMPT

Build a single self-contained `index.html` (inline CSS/JS, no external assets, no images, no audio) that replicates the homepage exactly as described in the specification above. Follow the specification verbatim: all visible copy exactly as written (including typos and missing spaces), colours and fonts described in words only (no hex codes, no font names in the build), no CSS `text-transform` (uppercase text written literally), no cookie/consent banner, no newsletter pop-up, no chat widget. Animations: implement only the rows marked Terverifikasi in §8A, with duration "tidak tercatat" unless the terminal section above gives a measured value clearly belonging to that animation; rows marked BELUM TERAMATI must not be animated. Page-data-only text (spec §12) must not appear in the build. The second page, where one exists, is documented in the spec; build it as a separate view in the same file only where the spec says so, otherwise document it only.
